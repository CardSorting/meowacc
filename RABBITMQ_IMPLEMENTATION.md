# RabbitMQ with CloudAMQP Implementation Guide

> **📚 Best Practices:** See `BEST_PRACTICES_RABBITMQ.md` for comprehensive collision prevention, rate limiting, and throughput optimization strategies.

## Architecture Overview

```
┌─────────────┐
│   Frontend  │
│  (React)    │
└──────┬──────┘
       │ HTTP POST /v1/ai/analyze
       │ HTTP POST /v1/ai/generate
       ▼
┌─────────────────────┐
│   Backend API       │
│   (Express)         │
│   - Job Publisher   │
│   - Status Tracker  │
└──────┬──────────────┘
       │ Publish to Queue
       ▼
┌─────────────────────┐
│   RabbitMQ          │
│   (CloudAMQP)       │
│   - ai.analyze      │
│   - ai.generate     │
│   - ai.dlq          │
└──────┬──────────────┘
       │ Consume Jobs
       ▼
┌─────────────────────┐
│   Worker Service    │
│   (Cloud Run)       │
│   - Job Consumer    │
│   - Gemini API      │
│   - Result Storage  │
└──────┬──────────────┘
       │ Store Result
       ▼
┌─────────────────────┐
│   Redis/Storage      │
│   (Result Cache)    │
└─────────────────────┘
```

## Step 1: CloudAMQP Setup

### 1.1 Create CloudAMQP Account

1. Go to https://www.cloudamqp.com/
2. Sign up for free account
3. Create a new instance:
   - **Plan:** Little Lemur (free) for dev, higher for production
   - **Region:** Choose closest to your Cloud Run region
   - **Name:** `meowacc-ai-queue`

### 1.2 Get Connection URL

From CloudAMQP dashboard:
- Copy the **AMQP URL** (format: `amqps://user:pass@host/vhost`)
- Save as environment variable: `CLOUDAMQP_URL`

### 1.3 Create Queues

Via CloudAMQP Management UI or API:

```javascript
// Queues to create:
1. ai.analyze
   - Durable: true
   - Priority: 10
   - TTL: 300000ms (5 minutes)
   - Dead-letter exchange: ai.dlx

2. ai.generate
   - Durable: true
   - Priority: 10
   - TTL: 300000ms (5 minutes)
   - Dead-letter exchange: ai.dlx

3. ai.archive
   - Durable: true
   - Priority: 1
   - TTL: 600000ms (10 minutes)
   - Dead-letter exchange: ai.dlx

4. ai.dlq (dead-letter queue)
   - Durable: true
   - For failed jobs after max retries
```

## Step 2: Backend API Implementation

### 2.1 Install Dependencies

```bash
cd /Users/bozoegg/Desktop/meowacc
npm install amqplib uuid
npm install --save-dev @types/amqplib @types/uuid
```

### 2.2 Create RabbitMQ Service

Create `src/services/rabbitmq.ts`:

```typescript
import amqp from 'amqplib';
import { v4 as uuidv4 } from 'uuid';

interface JobMessage {
  jobId: string;
  type: 'analyze' | 'generate';
  payload: any;
  userId?: string;
  timestamp: string;
}

class RabbitMQService {
  private connection: amqp.Connection | null = null;
  private channel: amqp.Channel | null = null;
  private readonly amqpUrl: string;

  constructor() {
    this.amqpUrl = process.env.CLOUDAMQP_URL || '';
    if (!this.amqpUrl) {
      throw new Error('CLOUDAMQP_URL environment variable is required');
    }
  }

  async connect(): Promise<void> {
    if (this.connection) {
      return; // Already connected
    }

    try {
      this.connection = await amqp.connect(this.amqpUrl);
      this.channel = await this.connection.createChannel();

      // Assert queues exist with best practices
      await this.channel.assertQueue('ai.analyze', {
        durable: true,
        arguments: {
          'x-queue-mode': 'lazy', // Store on disk for large backlogs
          'x-max-length': 10000, // Max queue length
          'x-message-ttl': 300000, // 5 minutes
          'x-max-priority': 10,
          'x-dead-letter-exchange': 'ai.dlx', // Dead-letter exchange
        },
      });

      await this.channel.assertQueue('ai.generate', {
        durable: true,
        arguments: {
          'x-message-ttl': 300000,
          'x-max-priority': 10,
        },
      });

      await this.channel.assertQueue('ai.archive', {
        durable: true,
        arguments: {
          'x-message-ttl': 600000,
          'x-max-priority': 10,
        },
      });

      // Dead-letter queue
      await this.channel.assertQueue('ai.dlq', { durable: true });

      console.log('✅ Connected to RabbitMQ');
    } catch (error) {
      console.error('❌ RabbitMQ connection error:', error);
      throw error;
    }
  }

  async publishJob(
    queue: 'ai.analyze' | 'ai.generate' | 'ai.archive',
    payload: any,
    priority: number = 5,
    idempotencyKey?: string
  ): Promise<string> {
    if (!this.channel) {
      await this.connect();
    }

    const jobId = uuidv4();
    const message: JobMessage = {
      jobId,
      type: queue.replace('ai.', '') as 'analyze' | 'generate',
      payload,
      idempotencyKey, // For deduplication
      timestamp: new Date().toISOString(),
    };

    // Enable publisher confirms for reliability
    await this.channel!.confirmSelect();

    const sent = this.channel!.publish(
      '',
      queue,
      Buffer.from(JSON.stringify(message)),
      {
        persistent: true,
        priority,
        messageId: idempotencyKey || jobId, // For deduplication
      }
    );

    if (!sent) {
      // Wait for drain if channel is full
      await new Promise<void>((resolve) => {
        this.channel!.once('drain', resolve);
      });
    }

    // Wait for confirmation
    await new Promise<void>((resolve, reject) => {
      this.channel!.once('ack', () => resolve());
      this.channel!.once('nack', () => reject(new Error('Message not confirmed')));
    });

    console.log(`📤 Published job ${jobId} to ${queue}`);
    return jobId;
  }

  async getQueueDepth(queue: string): Promise<number> {
    if (!this.channel) {
      await this.connect();
    }

    const queueInfo = await this.channel!.checkQueue(queue);
    return queueInfo.messageCount;
  }

  async close(): Promise<void> {
    if (this.channel) {
      await this.channel.close();
    }
    if (this.connection) {
      await this.connection.close();
    }
  }
}

export const rabbitMQ = new RabbitMQService();
```

### 2.3 Create Job Status Service

Create `src/services/jobStatus.ts`:

```typescript
import { v4 as uuidv4 } from 'uuid';

export type JobStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled';

export interface JobInfo {
  jobId: string;
  status: JobStatus;
  createdAt: string;
  startedAt?: string;
  completedAt?: string;
  result?: any;
  error?: string;
  queuePosition?: number;
}

// In-memory store (replace with Redis in production)
const jobStore = new Map<string, JobInfo>();

export const jobStatus = {
  create(jobId: string): JobInfo {
    const job: JobInfo = {
      jobId,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    jobStore.set(jobId, job);
    return job;
  },

  get(jobId: string): JobInfo | undefined {
    return jobStore.get(jobId);
  },

  update(jobId: string, updates: Partial<JobInfo>): void {
    const job = jobStore.get(jobId);
    if (job) {
      Object.assign(job, updates);
      jobStore.set(jobId, job);
    }
  },

  setStatus(jobId: string, status: JobStatus, result?: any, error?: string): void {
    const job = jobStore.get(jobId);
    if (job) {
      job.status = status;
      if (status === 'processing') {
        job.startedAt = new Date().toISOString();
      } else if (status === 'completed' || status === 'failed') {
        job.completedAt = new Date().toISOString();
      }
      if (result) job.result = result;
      if (error) job.error = error;
      jobStore.set(jobId, job);
    }
  },

  cancel(jobId: string): boolean {
    const job = jobStore.get(jobId);
    if (job && job.status === 'pending') {
      job.status = 'cancelled';
      jobStore.set(jobId, job);
      return true;
    }
    return false;
  },
};
```

### 2.4 Add API Endpoints

Update `src/index.ts` to add new endpoints:

```typescript
import { rabbitMQ } from './services/rabbitmq';
import { jobStatus } from './services/jobStatus';

// Initialize RabbitMQ on startup
rabbitMQ.connect().catch(console.error);

// POST /v1/ai/analyze
app.post('/v1/ai/analyze', async (req: Request, res: Response, next: NextFunction) => {
  const requestId = (req as any).requestId;
  
  try {
    const { image } = req.body;
    if (!image) {
      const err: AppError = new Error('Image is required');
      err.statusCode = 400;
      return next(err);
    }

    // Publish job to queue
    const jobId = await rabbitMQ.publishJob('ai.analyze', { image }, 10);
    
    // Create job status
    const job = jobStatus.create(jobId);
    const queueDepth = await rabbitMQ.getQueueDepth('ai.analyze');
    job.queuePosition = queueDepth;

    log.info('Analysis job created', { jobId, queueDepth }, requestId);

    res.status(202).json({
      jobId,
      status: 'pending',
      estimatedWait: queueDepth * 30, // ~30s per job
      queuePosition: queueDepth,
    });
  } catch (error: any) {
    log.error('Failed to create analysis job', { error: error.message }, requestId);
    next(error);
  }
});

// POST /v1/ai/generate
app.post('/v1/ai/generate', async (req: Request, res: Response, next: NextFunction) => {
  const requestId = (req as any).requestId;
  
  try {
    const { image, prompt, mode, variant, intensity, mangaPanelConfig } = req.body;
    if (!image || !prompt) {
      const err: AppError = new Error('Image and prompt are required');
      err.statusCode = 400;
      return next(err);
    }

    const jobId = await rabbitMQ.publishJob('ai.generate', {
      image,
      prompt,
      mode,
      variant,
      intensity,
      mangaPanelConfig,
    }, 10);

    const job = jobStatus.create(jobId);
    const queueDepth = await rabbitMQ.getQueueDepth('ai.generate');
    job.queuePosition = queueDepth;

    log.info('Generation job created', { jobId, queueDepth }, requestId);

    res.status(202).json({
      jobId,
      status: 'pending',
      estimatedWait: queueDepth * 45, // ~45s per job
      queuePosition: queueDepth,
    });
  } catch (error: any) {
    log.error('Failed to create generation job', { error: error.message }, requestId);
    next(error);
  }
});

// GET /v1/ai/jobs/:jobId
app.get('/v1/ai/jobs/:jobId', async (req: Request, res: Response) => {
  const { jobId } = req.params;
  const job = jobStatus.get(jobId);

  if (!job) {
    return res.status(404).json({ error: 'Job not found' });
  }

  // Update queue position if still pending
  if (job.status === 'pending') {
    const queue = job.type === 'analyze' ? 'ai.analyze' : 'ai.generate';
    const queueDepth = await rabbitMQ.getQueueDepth(queue);
    job.queuePosition = queueDepth;
  }

  res.json(job);
});

// DELETE /v1/ai/jobs/:jobId
app.delete('/v1/ai/jobs/:jobId', async (req: Request, res: Response) => {
  const { jobId } = req.params;
  const cancelled = jobStatus.cancel(jobId);

  if (cancelled) {
    res.json({ cancelled: true, message: 'Job cancelled' });
  } else {
    res.status(400).json({ cancelled: false, message: 'Job cannot be cancelled' });
  }
});
```

## Step 3: Worker Service Implementation

### 3.1 Create Worker Service

Create new directory: `/Users/bozoegg/Desktop/meowacc-worker`

```bash
mkdir -p /Users/bozoegg/Desktop/meowacc-worker/src
cd /Users/bozoegg/Desktop/meowacc-worker
npm init -y
npm install amqplib @google/genai
npm install --save-dev typescript @types/node ts-node
```

### 3.2 Worker Main File

Create `src/worker.ts`:

```typescript
import amqp from 'amqplib';
import { GoogleGenAI } from '@google/genai';
import axios from 'axios';

const AMQP_URL = process.env.CLOUDAMQP_URL || '';
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const BACKEND_API_URL = process.env.BACKEND_API_URL || 'http://localhost:8080';
const WORKER_CONCURRENCY = parseInt(process.env.WORKER_CONCURRENCY || '2', 10);

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
const IMAGE_MODEL = 'gemini-2.5-flash-image';
const ANALYSIS_MODEL = 'gemini-3-pro-preview';

interface JobMessage {
  jobId: string;
  type: 'analyze' | 'generate';
  payload: any;
  timestamp: string;
}

async function processAnalyzeJob(message: JobMessage): Promise<void> {
  const { jobId, payload } = message;
  console.log(`[${jobId}] Processing analysis job`);

  try {
    // Update status to processing
    await updateJobStatus(jobId, 'processing');

    const cleanBase64 = payload.image.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');
    
    // Call Gemini API
    const responseStream = await ai.models.generateContentStream({
      model: ANALYSIS_MODEL,
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType: 'image/jpeg',
            },
          },
          {
            text: 'Analyze this image and provide a detailed description suitable for image transformation.',
          },
        ],
      },
      config: {
        thinkingConfig: { thinkingBudget: 16384 }, // Reduced from 32768
      },
    });

    let fullText = '';
    for await (const chunk of responseStream) {
      const text = chunk.text;
      if (typeof text === 'string' && text.length > 0) {
        fullText += text;
      }
    }

    // Update status to completed
    await updateJobStatus(jobId, 'completed', { analysis: fullText });
    console.log(`[${jobId}] Analysis completed`);
  } catch (error: any) {
    console.error(`[${jobId}] Analysis failed:`, error.message);
    await updateJobStatus(jobId, 'failed', null, error.message);
    throw error; // Will trigger retry
  }
}

async function processGenerateJob(message: JobMessage): Promise<void> {
  const { jobId, payload } = message;
  console.log(`[${jobId}] Processing generation job`);

  try {
    await updateJobStatus(jobId, 'processing');

    const cleanBase64 = payload.image.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');
    
    const response = await ai.models.generateContent({
      model: IMAGE_MODEL,
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType: 'image/jpeg',
            },
          },
          {
            text: payload.prompt,
          },
        ],
      },
    });

    const parts = response.candidates?.[0]?.content?.parts;
    if (!parts) {
      throw new Error('No content generated');
    }

    let imageData: string | null = null;
    for (const part of parts) {
      if (part.inlineData && 'data' in part.inlineData && part.inlineData.data) {
        imageData = `data:image/png;base64,${part.inlineData.data}`;
        break;
      }
    }

    if (!imageData) {
      throw new Error('No image data found in response');
    }

    await updateJobStatus(jobId, 'completed', { image: imageData });
    console.log(`[${jobId}] Generation completed`);
  } catch (error: any) {
    console.error(`[${jobId}] Generation failed:`, error.message);
    await updateJobStatus(jobId, 'failed', null, error.message);
    throw error;
  }
}

async function updateJobStatus(
  jobId: string,
  status: 'processing' | 'completed' | 'failed',
  result?: any,
  error?: string
): Promise<void> {
  try {
    await axios.post(`${BACKEND_API_URL}/v1/ai/jobs/${jobId}/status`, {
      status,
      result,
      error,
    });
  } catch (err) {
    console.error(`Failed to update job status for ${jobId}:`, err);
  }
}

async function startWorker(): Promise<void> {
  console.log('🚀 Starting worker...');

  const connection = await amqp.connect(AMQP_URL);
  const channel = await connection.createChannel();

  // Set prefetch to limit concurrent jobs
  await channel.prefetch(WORKER_CONCURRENCY);

  // Consume from analyze queue
  await channel.consume('ai.analyze', async (msg) => {
    if (!msg) return;

    try {
      const message: JobMessage = JSON.parse(msg.content.toString());
      await processAnalyzeJob(message);
      channel.ack(msg);
    } catch (error: any) {
      console.error('Error processing analyze job:', error);
      // Nack with requeue for retry
      channel.nack(msg, false, true);
    }
  });

  // Consume from generate queue
  await channel.consume('ai.generate', async (msg) => {
    if (!msg) return;

    try {
      const message: JobMessage = JSON.parse(msg.content.toString());
      await processGenerateJob(message);
      channel.ack(msg);
    } catch (error: any) {
      console.error('Error processing generate job:', error);
      channel.nack(msg, false, true);
    }
  });

  console.log('✅ Worker started, waiting for jobs...');
}

// Start worker
startWorker().catch(console.error);
```

## Step 4: Frontend Integration

### 4.1 Update useImageGeneration Hook

Update `hooks/useImageGeneration.ts`:

```typescript
const API_BASE_URL = process.env.VITE_API_URL || 'https://api.meowacc.com';

const analyzeImage = async (preview: string) => {
  if (!preview) return;
  
  playMagic();
  setAnalyzing(true);
  setError(null);
  setLogContent('');
  setIsLogActive(true);

  try {
    // Submit job
    const response = await fetch(`${API_BASE_URL}/v1/ai/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ image: preview }),
    });

    const { jobId } = await response.json();

    // Poll for result
    const result = await pollJobStatus(jobId, (status) => {
      if (status.queuePosition !== undefined) {
        setLogContent(`Queue position: ${status.queuePosition}\nWaiting...`);
      }
    });

    if (result.status === 'completed' && result.result?.analysis) {
      setLogContent(result.result.analysis);
      const extractedPrompt = extractPromptFromResponse(result.result.analysis);
      setPrompt(extractedPrompt);
    } else if (result.status === 'failed') {
      throw new Error(result.error || 'Analysis failed');
    }
  } catch (err) {
    playError();
    const errorMessage = err instanceof Error ? err.message : 'Unknown error';
    setError(errorMessage);
  } finally {
    setAnalyzing(false);
  }
};

async function pollJobStatus(
  jobId: string,
  onUpdate?: (status: any) => void
): Promise<any> {
  const pollInterval = 2000; // 2 seconds
  const maxAttempts = 300; // 10 minutes max

  for (let i = 0; i < maxAttempts; i++) {
    const response = await fetch(`${API_BASE_URL}/v1/ai/jobs/${jobId}`);
    const status = await response.json();

    if (onUpdate) onUpdate(status);

    if (status.status === 'completed' || status.status === 'failed') {
      return status;
    }

    await new Promise(resolve => setTimeout(resolve, pollInterval));
  }

  throw new Error('Job timeout');
}
```

## Step 5: Deployment

### 5.1 Update Backend Environment

Add to `meowacc/.env`:
```bash
CLOUDAMQP_URL=amqps://user:pass@host/vhost
```

### 5.2 Deploy Worker Service

Create `meowacc-worker/Dockerfile`:
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
CMD ["node", "dist/worker.js"]
```

Deploy to Cloud Run:
```bash
gcloud run deploy meowacc-worker \
  --source . \
  --region us-central1 \
  --set-env-vars CLOUDAMQP_URL=...,GEMINI_API_KEY=...,BACKEND_API_URL=... \
  --min-instances 1 \
  --max-instances 10 \
  --cpu 2 \
  --memory 2Gi
```

## Next Steps

1. Set up CloudAMQP instance
2. Implement backend API endpoints
3. Create and deploy worker service
4. Update frontend to use new API
5. Test with load testing
6. Monitor queue depth and worker utilization

