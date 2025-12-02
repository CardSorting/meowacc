# Migration Plan: Client-Side Image Generation to Backend/Worker

## Executive Summary

This document outlines the plan to migrate client-side prompt enhancement and layout analysis logic to the backend worker service. The client currently performs these operations before sending requests to the API, but moving them to the backend will:

- **Improve consistency**: All prompt logic in one place
- **Reduce client bundle size**: Remove complex prompt enhancement code from frontend
- **Enable easier updates**: Update prompt logic without client deployments
- **Better security**: Keep prompt templates and logic server-side
- **Centralized processing**: All AI-related processing happens in the worker

## Current Architecture

### Client-Side (kawaii-meme-maker-2000)
```
Client → API Endpoint → RabbitMQ → Worker → Gemini API
```

**Current Flow:**
1. Client receives image and user inputs
2. Client performs layout analysis (`utils/layoutAnalyzer.ts`)
3. Client enhances prompt (`utils/promptEnhancer.ts`)
4. Client sends enhanced prompt + image to `/v1/ai/generate`
5. Backend publishes job to RabbitMQ
6. Worker processes job and calls Gemini API

**Client-Side Processing:**
- ✅ Layout analysis (for infographic mode)
- ✅ Prompt enhancement (all modes: standard, infographic, manga-panel, meme)
- ✅ Mode validation
- ✅ Social media detection
- ❌ Direct Gemini API calls (already migrated - `services/gemini.ts` is unused)

### Backend/Worker (meowacc)
**Current Worker Processing:**
- Receives job from RabbitMQ
- Extracts `image` and `prompt` from payload
- Calls Gemini API with prompt as-is
- Returns generated image

**Missing in Worker:**
- ❌ Prompt enhancement logic
- ❌ Layout analysis
- ❌ Mode-specific prompt generation

## Migration Goals

1. **Move prompt enhancement to worker** - All prompt logic runs server-side
2. **Move layout analysis to worker** - Analysis happens before prompt enhancement
3. **Simplify client** - Client only sends raw inputs (image, customPrompt, logContent, mode, variant, etc.)
4. **Maintain backward compatibility** - Support both old and new client versions during transition
5. **Remove unused code** - Clean up client-side `services/gemini.ts`

## Detailed Migration Plan

### Phase 1: Prepare Backend Infrastructure

#### 1.1 Copy Prompt Enhancement Utilities to Backend
**Files to Copy:**
- `kawaii-meme-maker-2000/utils/promptEnhancer.ts` → `meowacc/src/utils/promptEnhancer.ts`
- `kawaii-meme-maker-2000/utils/layoutAnalyzer.ts` → `meowacc/src/utils/layoutAnalyzer.ts`
- `kawaii-meme-maker-2000/utils/promptEnhancers/` → `meowacc/src/utils/promptEnhancers/`
- `kawaii-meme-maker-2000/utils/prompts/` → `meowacc/src/utils/prompts/`
- `kawaii-meme-maker-2000/utils/promptTemplates.ts` → `meowacc/src/utils/promptTemplates.ts`
- `kawaii-meme-maker-2000/utils/socialMediaDetector.ts` → `meowacc/src/utils/socialMediaDetector.ts`
- `kawaii-meme-maker-2000/utils/promptExtractor.ts` → `meowacc/src/utils/promptExtractor.ts`

**Dependencies to Install:**
- Check if any client-specific dependencies are needed (likely none, as these are pure TypeScript utilities)

**Action Items:**
- [ ] Create `meowacc/src/utils/` directory structure
- [ ] Copy all prompt-related utilities
- [ ] Update import paths (remove `../components/` references, use types instead)
- [ ] Create type definitions for `ModeType`, `InfographicVariant`, `InfographicIntensity`, `MangaPanelConfig`
- [ ] Test that utilities work in Node.js environment

#### 1.2 Create Type Definitions
**New File:** `meowacc/src/types/prompts.ts`
```typescript
export type ModeType = 'standard' | 'infographic' | 'manga-panel' | 'meme';
export type InfographicVariant = 'kawaii' | 'nekomimi' | 'y2k-sparkle';
export type InfographicIntensity = 1 | 2 | 3;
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
```

**Action Items:**
- [ ] Create type definitions file
- [ ] Update copied utilities to use these types instead of component imports

#### 1.3 Update Worker to Support Enhanced Processing
**File:** `meowacc/worker/src/index.ts`

**Changes Needed:**
1. Import prompt enhancement utilities
2. Update `processGenerateJob` to:
   - Extract raw inputs from payload (image, customPrompt, logContent, mode, variant, intensity, mangaPanelConfig)
   - Perform layout analysis if needed (for infographic mode)
   - Enhance prompt using `enhancePrompt()`
   - Call Gemini API with enhanced prompt

**New Function Signature:**
```typescript
async function processGenerateJob(
  message: JobMessage,
  gemini: GeminiClient,
  jobId: string
): Promise<any> {
  const { payload } = message;
  
  // Extract raw inputs
  const {
    image,
    customPrompt,      // NEW: raw prompt from client
    logContent,        // NEW: analysis log from client
    mode,              // NEW: generation mode
    variant,           // NEW: infographic/manga variant
    intensity,         // NEW: infographic intensity
    mangaPanelConfig,  // NEW: manga panel configuration
  } = payload;
  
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
  
  // Call Gemini API with enhanced prompt
  const generatedImage = await gemini.generateImage(
    image,
    enhancedPrompt,
    { onProgress: ... }
  );
  
  return { image: generatedImage, ... };
}
```

**Action Items:**
- [ ] Update `processGenerateJob` function
- [ ] Add imports for prompt utilities
- [ ] Update job payload interface to include new fields
- [ ] Test with various modes and configurations

### Phase 2: Update API Endpoints

#### 2.1 Update Generate Endpoint to Accept Raw Inputs
**File:** `meowacc/src/index.ts`

**Current Payload:**
```typescript
{
  image: string,
  prompt: string,  // Already enhanced
  mode?: string,
  variant?: string,
  intensity?: number,
  mangaPanelConfig?: object,
}
```

**New Payload:**
```typescript
{
  image: string,
  customPrompt?: string,      // Raw prompt from user
  logContent?: string,         // Analysis log from analyze step
  mode?: ModeType,
  variant?: InfographicVariant,
  intensity?: InfographicIntensity,
  mangaPanelConfig?: MangaPanelConfig,
  // Backward compatibility: if 'prompt' is provided, use it directly
  prompt?: string,  // DEPRECATED: Enhanced prompt (for backward compatibility)
}
```

**Backward Compatibility:**
- If `prompt` is provided (old client), use it directly (skip enhancement)
- If `customPrompt` is provided (new client), perform enhancement in worker
- Log deprecation warning if `prompt` is used

**Action Items:**
- [ ] Update request validation
- [ ] Add backward compatibility logic
- [ ] Update TypeScript types
- [ ] Add deprecation warnings

### Phase 3: Update Client

#### 3.1 Simplify Client Hook
**File:** `kawaii-meme-maker-2000/hooks/useImageGeneration.ts`

**Current Flow:**
```typescript
// Client performs layout analysis
let layoutAnalysis;
if (normalizedMode === 'infographic') {
  layoutAnalysis = analyzeLayout(logContent, customPrompt);
}

// Client enhances prompt
const finalPrompt = enhancePrompt({
  customPrompt,
  logContent,
  mode: normalizedMode,
  variant,
  layoutAnalysis,
  mangaPanelConfig,
  intensity,
});

// Client sends enhanced prompt
await fetch(`${API_BASE_URL}/v1/ai/generate`, {
  body: JSON.stringify({
    image: preview,
    prompt: finalPrompt,  // Enhanced prompt
    mode: normalizedMode,
    variant,
    intensity,
    mangaPanelConfig,
  }),
});
```

**New Flow:**
```typescript
// Client sends raw inputs (no enhancement)
await fetch(`${API_BASE_URL}/v1/ai/generate`, {
  body: JSON.stringify({
    image: preview,
    customPrompt,      // Raw prompt
    logContent,        // Analysis log
    mode: normalizedMode,
    variant,
    intensity,
    mangaPanelConfig,
  }),
});
```

**Action Items:**
- [ ] Remove prompt enhancement from `generateImage` function
- [ ] Remove layout analysis from `generateImage` function
- [ ] Update request payload to send raw inputs
- [ ] Remove imports for `enhancePrompt`, `analyzeLayout`
- [ ] Keep mode validation (still useful for client-side UI)

#### 3.2 Remove Unused Code
**Files to Remove/Update:**
- `kawaii-meme-maker-2000/services/gemini.ts` - Already unused, can be deleted
- Consider keeping prompt utilities for now (for backward compatibility during transition)

**Action Items:**
- [ ] Delete `services/gemini.ts`
- [ ] Update imports that reference it (if any)
- [ ] Document which utilities can be removed after migration is complete

### Phase 4: Testing & Validation

#### 4.1 Test Scenarios
1. **Standard Mode**
   - [ ] Test with custom prompt
   - [ ] Test with log content
   - [ ] Test with social media detection

2. **Infographic Mode**
   - [ ] Test with different variants (kawaii, nekomimi, y2k-sparkle)
   - [ ] Test with different intensities (1, 2, 3)
   - [ ] Test layout analysis with various log content types

3. **Manga Panel Mode**
   - [ ] Test with different panel configurations
   - [ ] Test automatic vs manual mode
   - [ ] Test with different variants

4. **Meme Mode**
   - [ ] Test with custom prompt
   - [ ] Test with log content

5. **Backward Compatibility**
   - [ ] Test old client (sends `prompt`) still works
   - [ ] Test new client (sends `customPrompt`) works
   - [ ] Verify deprecation warnings are logged

#### 4.2 Performance Testing
- [ ] Measure prompt enhancement time in worker
- [ ] Measure layout analysis time in worker
- [ ] Compare total job processing time (before vs after)
- [ ] Verify no significant performance degradation

#### 4.3 Error Handling
- [ ] Test with invalid mode
- [ ] Test with missing required fields
- [ ] Test with malformed prompt
- [ ] Test with very long prompts
- [ ] Test with invalid layout analysis data

### Phase 5: Deployment Strategy

#### 5.1 Deployment Order
1. **Deploy Backend Changes First**
   - Deploy updated worker with prompt enhancement
   - Deploy updated API with backward compatibility
   - Monitor for errors

2. **Gradual Client Rollout**
   - Deploy new client version to staging
   - Test thoroughly
   - Deploy to production gradually (canary deployment)
   - Monitor error rates

3. **Cleanup**
   - After all clients are updated, remove backward compatibility code
   - Remove unused client-side utilities (optional, can keep for reference)

#### 5.2 Rollback Plan
- Keep old worker version available for quick rollback
- API supports both old and new payloads, so rollback is safe
- Client can be rolled back independently

## Implementation Checklist

### Backend/Worker
- [ ] Copy prompt enhancement utilities to `meowacc/src/utils/`
- [ ] Create type definitions in `meowacc/src/types/prompts.ts`
- [ ] Update `processGenerateJob` to perform prompt enhancement
- [ ] Add layout analysis to worker
- [ ] Update job payload interface
- [ ] Add unit tests for prompt enhancement
- [ ] Add integration tests for worker

### API
- [ ] Update `/v1/ai/generate` endpoint to accept raw inputs
- [ ] Add backward compatibility for old `prompt` field
- [ ] Add deprecation warnings
- [ ] Update request validation
- [ ] Update API documentation

### Client
- [ ] Remove prompt enhancement from `useImageGeneration.ts`
- [ ] Remove layout analysis from `useImageGeneration.ts`
- [ ] Update request payload to send raw inputs
- [ ] Remove unused imports
- [ ] Delete `services/gemini.ts`
- [ ] Update client documentation

### Testing
- [ ] Test all modes (standard, infographic, manga-panel, meme)
- [ ] Test backward compatibility
- [ ] Performance testing
- [ ] Error handling testing
- [ ] End-to-end testing

### Deployment
- [ ] Deploy backend changes
- [ ] Monitor for errors
- [ ] Deploy client changes
- [ ] Monitor error rates
- [ ] Cleanup unused code

## Benefits After Migration

1. **Reduced Client Bundle Size**
   - Remove ~50KB+ of prompt enhancement code
   - Faster initial page load
   - Better mobile performance

2. **Centralized Logic**
   - All prompt logic in one place
   - Easier to update and maintain
   - Consistent behavior across all clients

3. **Better Security**
   - Prompt templates stay server-side
   - Can't be reverse-engineered from client
   - Can update prompts without client deployment

4. **Easier Testing**
   - Test prompt logic in isolation
   - No need to test in browser environment
   - Can use standard Node.js testing tools

5. **Better Monitoring**
   - Can log prompt enhancement metrics
   - Can track which prompts are most effective
   - Can A/B test different prompt strategies

## Risks & Mitigations

### Risk 1: Breaking Changes
**Mitigation:** Implement backward compatibility, support both old and new payloads

### Risk 2: Performance Impact
**Mitigation:** 
- Measure performance before and after
- Layout analysis is lightweight (text analysis)
- Prompt enhancement is string manipulation (very fast)

### Risk 3: Worker Processing Time
**Mitigation:**
- Prompt enhancement is synchronous and fast (<10ms)
- Layout analysis is also fast (<50ms)
- Total overhead should be <100ms

### Risk 4: Client-Only Features
**Mitigation:**
- Review all prompt utilities to ensure they work in Node.js
- Some browser-specific APIs might need alternatives
- Most utilities are pure TypeScript, should work fine

## Timeline Estimate

- **Phase 1 (Backend Prep):** 2-3 days
- **Phase 2 (API Updates):** 1 day
- **Phase 3 (Client Updates):** 1-2 days
- **Phase 4 (Testing):** 2-3 days
- **Phase 5 (Deployment):** 1 day

**Total:** ~7-10 days

## Next Steps

1. Review and approve this migration plan
2. Create feature branch for migration
3. Start with Phase 1 (Backend Prep)
4. Test incrementally as each phase completes
5. Deploy when all phases are complete and tested

