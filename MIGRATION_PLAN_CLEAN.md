# Clean Migration Plan: Client-Side to Backend (No Backward Compatibility)

## Overview

This plan migrates prompt enhancement and layout analysis from client to backend worker, with **no backward compatibility** to prevent legacy complexity and collisions. This is a clean break migration.

## Current State

### Client Flow (Current)
```
User Input → Client (enhances prompt) → API → RabbitMQ → Worker (uses prompt as-is) → Gemini API
```

### Target Flow (After Migration)
```
User Input → Client (sends raw inputs) → API → RabbitMQ → Worker (enhances prompt) → Gemini API
```

## Migration Strategy: Clean Break

### Principles
1. **No backward compatibility** - Old clients will break, force update
2. **Single source of truth** - All prompt logic in backend
3. **Shared types** - Types defined once, used by both client and backend
4. **Atomic deployment** - Backend and client must deploy together (or backend first with feature flag)

## Phase 1: Create Shared Type Definitions

### 1.1 Create Shared Types Package
**Location:** `kawaii-meme-maker-2000/src/types/prompts.ts` (client) and `meowacc/src/types/prompts.ts` (backend)

**Content:**
```typescript
// Shared type definitions for prompt enhancement
// Used by both client and backend

export type ModeType = 'standard' | 'infographic' | 'manga-panel' | 'meme';
export type InfographicVariant = 'kawaii' | 'nekomimi' | 'y2k-sparkle';
export type InfographicIntensity = 1 | 2; // Note: client uses 1-3, but backend should use 1-2 based on ModeSelector

export interface MangaPanelConfig {
  mode: 'automatic' | 'manual';
  panelCount: number;
  layout: 'single' | 'vertical-strip' | 'grid' | 'dynamic';
  composition: 'close-up' | 'medium' | 'wide' | 'mixed';
  speechBubbles: boolean;
  actionLines: boolean;
  screenTones: boolean;
  variant?: InfographicVariant;
}

export interface LayoutAnalysis {
  layoutType: 'comparison' | 'timeline' | 'process' | 'hierarchical' | 'statistical' | 'narrative' | 'mixed' | 'unknown';
  detectedElements: {
    charts: boolean;
    graphs: boolean;
    tables: boolean;
    lists: boolean;
    images: boolean;
    textBlocks: number;
    numbers: number;
    icons: boolean;
  };
  complexity: 'simple' | 'moderate' | 'complex';
  recommendedStructure: {
    sections: number;
    flow: 'vertical' | 'horizontal' | 'grid' | 'radial';
    emphasis: 'visual' | 'text' | 'balanced';
  };
  confidence: number; // 0-1
}

export interface GenerateJobPayload {
  image: string; // Base64 image
  customPrompt?: string; // Raw user prompt (not enhanced)
  logContent?: string; // Analysis log from analyze step
  mode?: ModeType;
  variant?: InfographicVariant;
  intensity?: InfographicIntensity;
  mangaPanelConfig?: MangaPanelConfig;
}
```

**Action Items:**
- [ ] Create `kawaii-meme-maker-2000/src/types/prompts.ts`
- [ ] Create `meowacc/src/types/prompts.ts` (identical)
- [ ] Update `components/ModeSelector.tsx` to import from types
- [ ] Update `components/MangaPanelConfig.tsx` to import from types
- [ ] Verify all types match exactly

## Phase 2: Copy Utilities to Backend

### 2.1 Files to Copy

**Source:** `kawaii-meme-maker-2000/utils/`  
**Target:** `meowacc/src/utils/`

**Files to Copy:**
```
utils/promptEnhancer.ts → meowacc/src/utils/promptEnhancer.ts
utils/layoutAnalyzer.ts → meowacc/src/utils/layoutAnalyzer.ts
utils/socialMediaDetector.ts → meowacc/src/utils/socialMediaDetector.ts
utils/promptExtractor.ts → meowacc/src/utils/promptExtractor.ts
utils/promptTemplates.ts → meowacc/src/utils/promptTemplates.ts
utils/promptEnhancers/ → meowacc/src/utils/promptEnhancers/
utils/prompts/ → meowacc/src/utils/prompts/
```

**Action Items:**
- [ ] Copy all files maintaining directory structure
- [ ] Update all imports to use `../types/prompts` instead of `../components/ModeSelector`
- [ ] Remove any React-specific imports (if any)
- [ ] Remove any browser-specific APIs (if any)
- [ ] Test that utilities work in Node.js environment

### 2.2 Update Imports in Copied Files

**Find and Replace:**
```typescript
// OLD
import { ModeType, InfographicVariant, InfographicIntensity } from '../../components/ModeSelector';
import { MangaPanelConfig } from '../../components/MangaPanelConfig';

// NEW
import { ModeType, InfographicVariant, InfographicIntensity, MangaPanelConfig } from '../types/prompts';
```

**Files to Update:**
- All files in `promptEnhancers/`
- All files in `prompts/`
- `promptEnhancer.ts`
- Any other files with component imports

**Action Items:**
- [ ] Use find/replace to update all imports
- [ ] Verify no component imports remain
- [ ] Test imports resolve correctly

### 2.3 Verify Node.js Compatibility

**Check for:**
- Browser-only APIs (document, window, etc.)
- React-specific code
- Client-side only dependencies

**Action Items:**
- [ ] Review all copied files for browser APIs
- [ ] Remove or replace any browser-specific code
- [ ] Verify all dependencies are Node.js compatible
- [ ] Test utilities in Node.js environment

## Phase 3: Update Backend Worker

### 3.1 Update Worker to Perform Prompt Enhancement

**File:** `meowacc/worker/src/index.ts`

**Current `processGenerateJob` function:**
```typescript
async function processGenerateJob(
  message: JobMessage,
  gemini: GeminiClient,
  jobId: string
): Promise<any> {
  const { payload } = message;
  
  if (!payload.image || !payload.prompt) {
    throw new Error('Image and prompt are required for generation');
  }
  
  // ... calls gemini.generateImage with payload.prompt
}
```

**New `processGenerateJob` function:**
```typescript
import { enhancePrompt } from '../../src/utils/promptEnhancer.js';
import { analyzeLayout } from '../../src/utils/layoutAnalyzer.js';
import { GenerateJobPayload } from '../../src/types/prompts.js';

async function processGenerateJob(
  message: JobMessage,
  gemini: GeminiClient,
  jobId: string
): Promise<any> {
  const { payload } = message;
  
  // Validate new payload structure
  const generatePayload = payload as GenerateJobPayload;
  if (!generatePayload.image) {
    throw new Error('Image is required for generation');
  }
  
  // Extract raw inputs
  const {
    image,
    customPrompt,
    logContent,
    mode = 'standard',
    variant,
    intensity,
    mangaPanelConfig,
  } = generatePayload;
  
  // Perform layout analysis if needed (for infographic mode)
  let layoutAnalysis;
  if (mode === 'infographic' && logContent) {
    layoutAnalysis = analyzeLayout(logContent, customPrompt);
  }
  
  // Enhance prompt server-side
  const enhancedPrompt = enhancePrompt({
    customPrompt,
    logContent,
    mode,
    variant,
    layoutAnalysis,
    mangaPanelConfig,
    intensity,
  });
  
  // Update progress: preparing
  await jobStatus.updateProgress(jobId, {
    stage: 'preparing',
    progress: 10,
    message: 'Preparing image for generation',
  });
  
  const apiStartTime = Date.now();
  
  // Call Gemini API with enhanced prompt
  const generatedImage = await gemini.generateImage(
    image,
    enhancedPrompt,
    {
      onProgress: async (progress) => {
        // ... existing progress tracking
      },
    }
  );
  
  // ... rest of function
}
```

**Action Items:**
- [ ] Add imports for prompt utilities
- [ ] Update `processGenerateJob` function
- [ ] Update `JobMessage` type to use `GenerateJobPayload`
- [ ] Add validation for new payload structure
- [ ] Test with various modes and configurations

### 3.2 Update JobMessage Type

**File:** `meowacc/src/services/rabbitmq.ts`

**Update interface:**
```typescript
export interface JobMessage {
  jobId: string;
  idempotencyKey?: string;
  correlationId?: string;
  type: 'analyze' | 'generate';
  payload: any; // For 'generate', this should be GenerateJobPayload
  timestamp: string;
}
```

**Action Items:**
- [ ] Import `GenerateJobPayload` type
- [ ] Update type documentation
- [ ] Add validation in worker

## Phase 4: Update API Endpoints

### 4.1 Update Generate Endpoint

**File:** `meowacc/src/index.ts`

**Current endpoint:**
```typescript
app.post('/v1/ai/generate', async (req: Request, res: Response, next: NextFunction) => {
  const { image, prompt, mode, variant, intensity, mangaPanelConfig } = req.body;
  if (!image || !prompt) {
    // Error: Image and prompt required
  }
  // ... uses prompt directly
});
```

**New endpoint (NO BACKWARD COMPATIBILITY):**
```typescript
import { GenerateJobPayload, ModeType } from './types/prompts.js';

app.post('/v1/ai/generate', async (req: Request, res: Response, next: NextFunction) => {
  const requestId = (req as any).requestId;
  
  try {
    const payload: GenerateJobPayload = req.body;
    const { image, customPrompt, logContent, mode, variant, intensity, mangaPanelConfig } = payload;
    
    // Validate required fields
    if (!image) {
      const err: AppError = new Error('Image is required');
      err.statusCode = 400;
      err.code = 'MISSING_IMAGE';
      return next(err);
    }
    
    // Validate mode if provided
    if (mode && !['standard', 'infographic', 'manga-panel', 'meme'].includes(mode)) {
      const err: AppError = new Error(`Invalid mode: ${mode}`);
      err.statusCode = 400;
      err.code = 'INVALID_MODE';
      return next(err);
    }
    
    // Generate idempotency key from image + inputs
    const idempotencyKey = generateIdempotencyKey(
      image, 
      customPrompt || '', 
      logContent || '', 
      mode || 'standard'
    );
    
    // ... rest of endpoint logic (same as before)
    // Publish job with new payload structure
    const jobId = await rabbitMQ.publishJob(
      'ai.generate',
      payload, // Send full GenerateJobPayload
      10,
      idempotencyKey,
      correlationId
    );
    
    // ... rest of function
  } catch (error: any) {
    // ... error handling
  }
});
```

**Key Changes:**
1. ✅ Accept `GenerateJobPayload` instead of `{ image, prompt, ... }`
2. ✅ Validate `image` is required (not `prompt`)
3. ✅ Validate `mode` if provided
4. ✅ Update idempotency key generation
5. ✅ Send full payload to RabbitMQ

**Action Items:**
- [ ] Update request validation
- [ ] Remove `prompt` field requirement
- [ ] Add `mode` validation
- [ ] Update idempotency key generation
- [ ] Update payload sent to RabbitMQ
- [ ] Add comprehensive error messages

### 4.2 Update Idempotency Key Generation

**File:** `meowacc/src/services/idempotency.ts`

**Current:**
```typescript
export function generateIdempotencyKey(image: string, prompt: string): string {
  // Uses image + prompt
}
```

**New:**
```typescript
export function generateIdempotencyKey(
  image: string, 
  customPrompt?: string, 
  logContent?: string, 
  mode?: string
): string {
  const content = [
    image,
    customPrompt || '',
    logContent || '',
    mode || 'standard',
  ].join('|');
  // ... hash content
}
```

**Action Items:**
- [ ] Update function signature
- [ ] Update all call sites
- [ ] Test idempotency still works

## Phase 5: Update Client

### 5.1 Update Client Hook

**File:** `kawaii-meme-maker-2000/hooks/useImageGeneration.ts`

**Current `generateImage` function:**
```typescript
const generateImage = async (
  preview: string,
  customPrompt: string,
  logContent: string,
  t: any,
  mode?: ModeType,
  variant?: InfographicVariant,
  mangaPanelConfig?: MangaPanelConfig,
  intensity?: InfographicIntensity
) => {
  // ... validates mode
  // ... performs layout analysis
  // ... enhances prompt
  // ... sends enhanced prompt
  const response = await fetch(`${API_BASE_URL}/v1/ai/generate`, {
    body: JSON.stringify({
      image: preview,
      prompt: finalPrompt, // Enhanced prompt
      mode: normalizedMode,
      variant,
      intensity,
      mangaPanelConfig,
    }),
  });
};
```

**New `generateImage` function:**
```typescript
import { ModeType, InfographicVariant, InfographicIntensity, MangaPanelConfig, GenerateJobPayload } from '../types/prompts';

const generateImage = async (
  preview: string,
  customPrompt: string,
  logContent: string,
  t: any,
  mode?: ModeType,
  variant?: InfographicVariant,
  mangaPanelConfig?: MangaPanelConfig,
  intensity?: InfographicIntensity
) => {
  if (!preview) return;

  // Cancel previous request
  abortControllerRef.current?.abort();
  abortControllerRef.current = new AbortController();

  playProcess();
  setLoading(true);
  setError(null);
  setQueuePosition(null);

  try {
    // Validate and normalize mode (still useful for client-side validation)
    const validModes: ModeType[] = ['standard', 'infographic', 'manga-panel', 'meme'];
    const normalizedMode: ModeType = (mode && validModes.includes(mode)) ? mode : 'standard';
    
    if (mode !== normalizedMode) {
      console.warn(`[generateImage] Invalid mode "${mode}", defaulting to "standard"`);
    }

    // REMOVED: Layout analysis (now done in backend)
    // REMOVED: Prompt enhancement (now done in backend)

    // Prepare payload with raw inputs
    const payload: GenerateJobPayload = {
      image: preview,
      customPrompt,
      logContent,
      mode: normalizedMode,
      variant,
      intensity,
      mangaPanelConfig,
    };

    // Submit job with raw inputs
    const response = await fetch(`${API_BASE_URL}/v1/ai/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: abortControllerRef.current.signal,
    });

    if (!response.ok) {
      throw new Error(`Failed to submit job: ${response.statusText}`);
    }

    const { jobId, estimatedWait, queuePosition: initialQueuePosition } = await response.json();
    setQueuePosition(initialQueuePosition);

    // Poll for result (same as before)
    const result = await pollJobStatus(jobId, (status) => {
      if (status.queuePosition !== undefined) {
        setQueuePosition(status.queuePosition);
      }
    });

    if (result.status === 'completed' && result.result?.image) {
      setGeneratedImage(result.result.image);
      // ... archive upload
    } else {
      throw new Error(result.error || 'Generation failed');
    }
  } catch (err) {
    // ... error handling
  } finally {
    setLoading(false);
    setQueuePosition(null);
  }
};
```

**Action Items:**
- [ ] Remove `enhancePrompt` import
- [ ] Remove `analyzeLayout` import
- [ ] Remove `getModeKeywords` import (validation now in backend)
- [ ] Remove prompt enhancement logic
- [ ] Remove layout analysis logic
- [ ] Update request payload
- [ ] Import types from `types/prompts`
- [ ] Keep mode validation (useful for UI)

### 5.2 Remove Unused Imports

**Files to Update:**
- `hooks/useImageGeneration.ts`
- Any other files that import prompt utilities

**Action Items:**
- [ ] Remove unused imports
- [ ] Verify no broken imports
- [ ] Test client still compiles

### 5.3 Delete Unused Files (Optional)

**Files that can be deleted after migration:**
- `services/gemini.ts` - Already unused
- Prompt utilities can stay for reference, but won't be used

**Action Items:**
- [ ] Delete `services/gemini.ts`
- [ ] Document which utilities are now backend-only
- [ ] Consider keeping utilities for reference (or delete after migration complete)

## Phase 6: Update Component Imports

### 6.1 Update Components to Use Shared Types

**File:** `kawaii-meme-maker-2000/components/ModeSelector.tsx`

**Change:**
```typescript
// OLD
export type ModeType = 'standard' | 'infographic' | 'manga-panel' | 'meme';
export type InfographicVariant = 'kawaii' | 'nekomimi' | 'y2k-sparkle';
export type InfographicIntensity = 1 | 2;

// NEW
import { ModeType, InfographicVariant, InfographicIntensity } from '../types/prompts';
// Re-export for backward compatibility with existing component usage
export type { ModeType, InfographicVariant, InfographicIntensity };
```

**File:** `kawaii-meme-maker-2000/components/MangaPanelConfig.tsx`

**Change:**
```typescript
// OLD
export interface MangaPanelConfig { ... }

// NEW
import { MangaPanelConfig } from '../types/prompts';
// Re-export for backward compatibility
export type { MangaPanelConfig };
```

**Action Items:**
- [ ] Update `ModeSelector.tsx` to import from types
- [ ] Update `MangaPanelConfig.tsx` to import from types
- [ ] Re-export types for backward compatibility with other components
- [ ] Test components still work

## Phase 7: Testing

### 7.1 Unit Tests

**Backend:**
- [ ] Test `enhancePrompt` with all modes
- [ ] Test `analyzeLayout` with various inputs
- [ ] Test worker `processGenerateJob` with new payload
- [ ] Test API endpoint validation

**Client:**
- [ ] Test `generateImage` sends correct payload
- [ ] Test mode validation
- [ ] Test error handling

### 7.2 Integration Tests

- [ ] Test full flow: Client → API → Worker → Gemini
- [ ] Test all modes (standard, infographic, manga-panel, meme)
- [ ] Test with various configurations
- [ ] Test error scenarios

### 7.3 End-to-End Tests

- [ ] Upload image → Analyze → Generate (all modes)
- [ ] Test infographic with layout analysis
- [ ] Test manga panel with various configs
- [ ] Test meme mode
- [ ] Test error handling and recovery

## Phase 8: Deployment Strategy

### 8.1 Deployment Order (Critical)

**Option 1: Coordinated Deployment (Recommended)**
1. Deploy backend with new API (rejects old format)
2. Deploy client immediately after (sends new format)
3. **No gap** - old clients will fail, force update

**Option 2: Feature Flag (Safer)**
1. Deploy backend with feature flag (accepts both formats)
2. Deploy client with feature flag (sends new format)
3. Enable feature flag
4. Monitor for issues
5. Remove old format support

**Recommendation:** Use Option 1 for clean break, but have rollback plan ready.

### 8.2 Rollback Plan

**If issues occur:**
1. Rollback client to previous version (sends old format)
2. Rollback backend to previous version (accepts old format)
3. Investigate issues
4. Fix and redeploy

**Note:** Since we're doing clean break, rollback means reverting both client and backend.

### 8.3 Communication

**Before Deployment:**
- [ ] Document breaking change
- [ ] Notify users of required client update
- [ ] Update API documentation
- [ ] Version API if needed (consider `/v2/ai/generate`)

## Implementation Checklist

### Backend
- [ ] Create shared types (`meowacc/src/types/prompts.ts`)
- [ ] Copy prompt utilities to backend
- [ ] Update all imports in copied utilities
- [ ] Verify Node.js compatibility
- [ ] Update worker `processGenerateJob`
- [ ] Update API endpoint `/v1/ai/generate`
- [ ] Update idempotency key generation
- [ ] Add validation and error handling
- [ ] Write unit tests
- [ ] Write integration tests

### Client
- [ ] Create shared types (`kawaii-meme-maker-2000/src/types/prompts.ts`)
- [ ] Update components to use shared types
- [ ] Update `useImageGeneration` hook
- [ ] Remove prompt enhancement logic
- [ ] Remove layout analysis logic
- [ ] Update request payload
- [ ] Remove unused imports
- [ ] Delete `services/gemini.ts`
- [ ] Write unit tests
- [ ] Write integration tests

### Deployment
- [ ] Prepare deployment plan
- [ ] Prepare rollback plan
- [ ] Update documentation
- [ ] Coordinate deployment timing
- [ ] Monitor after deployment
- [ ] Verify all functionality works

## Benefits of Clean Break

1. **No Legacy Code** - No backward compatibility to maintain
2. **Simpler Implementation** - Single code path, no conditionals
3. **Clearer Errors** - Old clients get clear error messages
4. **Forces Update** - Ensures all clients use new format
5. **Easier Maintenance** - No dual code paths

## Risks & Mitigations

### Risk 1: Breaking Existing Clients
**Mitigation:** 
- Coordinate deployment (backend + client together)
- Have rollback plan ready
- Clear error messages for old clients

### Risk 2: Deployment Timing
**Mitigation:**
- Use feature flag approach if needed
- Deploy during low-traffic period
- Have monitoring ready

### Risk 3: Type Mismatches
**Mitigation:**
- Use identical type definitions
- Test type compatibility
- Use TypeScript strict mode

## Timeline Estimate

- **Phase 1 (Shared Types):** 0.5 days
- **Phase 2 (Copy Utilities):** 1 day
- **Phase 3 (Update Worker):** 1 day
- **Phase 4 (Update API):** 1 day
- **Phase 5 (Update Client):** 1 day
- **Phase 6 (Update Components):** 0.5 days
- **Phase 7 (Testing):** 2-3 days
- **Phase 8 (Deployment):** 1 day

**Total:** ~7-9 days

## Next Steps

1. ✅ Review and approve this plan
2. ⏭️ Create feature branch
3. ⏭️ Start Phase 1: Create shared types
4. ⏭️ Proceed through phases sequentially
5. ⏭️ Test thoroughly before deployment
6. ⏭️ Deploy with coordination

