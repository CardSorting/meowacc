# Migration Investigation Summary

## Migration Strategy: Clean Break (No Backward Compatibility)

This migration uses a **clean break approach** - no backward compatibility to prevent legacy complexity and collisions. Old clients will break and must update.

## Current State Analysis

### ✅ Already Migrated
- **Direct Gemini API calls** - Client no longer calls Gemini API directly
- **Job queue system** - Client submits jobs to backend API, which queues them in RabbitMQ
- **Worker processing** - Backend worker processes jobs and calls Gemini API

### ⚠️ Still Client-Side (Needs Migration)
1. **Prompt Enhancement** (`utils/promptEnhancer.ts`)
   - Enhances user prompts based on mode (standard, infographic, manga-panel, meme)
   - Adds mode-specific instructions and formatting
   - Handles layout analysis integration

2. **Layout Analysis** (`utils/layoutAnalyzer.ts`)
   - Analyzes log content to detect layout types (comparison, timeline, process, etc.)
   - Provides recommendations for infographic layouts
   - Used only for infographic mode

3. **Unused Code**
   - `services/gemini.ts` - Legacy file, not imported anywhere (can be deleted)

## Key Findings

### Architecture Flow
```
Current:
Client (enhances prompt) → API → RabbitMQ → Worker (uses prompt as-is) → Gemini API

Proposed:
Client (sends raw inputs) → API → RabbitMQ → Worker (enhances prompt) → Gemini API
```

### What Needs to Move

| Component | Current Location | Target Location | Complexity |
|-----------|-----------------|-----------------|------------|
| Prompt Enhancement | `kawaii-meme-maker-2000/utils/promptEnhancer.ts` | `meowacc/src/utils/promptEnhancer.ts` | Medium |
| Layout Analysis | `kawaii-meme-maker-2000/utils/layoutAnalyzer.ts` | `meowacc/src/utils/layoutAnalyzer.ts` | Low |
| Prompt Templates | `kawaii-meme-maker-2000/utils/prompts/` | `meowacc/src/utils/prompts/` | Low |
| Prompt Enhancers | `kawaii-meme-maker-2000/utils/promptEnhancers/` | `meowacc/src/utils/promptEnhancers/` | Medium |
| Social Media Detection | `kawaii-meme-maker-2000/utils/socialMediaDetector.ts` | `meowacc/src/utils/socialMediaDetector.ts` | Low |

### Client Payload Changes

**Current (Client sends enhanced prompt):**
```typescript
{
  image: string,
  prompt: string,  // Already enhanced by client
  mode?: string,
  variant?: string,
  intensity?: number,
  mangaPanelConfig?: object,
}
```

**Proposed (Client sends raw inputs):**
```typescript
{
  image: string,
  customPrompt?: string,      // Raw user prompt
  logContent?: string,         // Analysis log from analyze step
  mode?: ModeType,
  variant?: InfographicVariant,
  intensity?: InfographicIntensity,
  mangaPanelConfig?: MangaPanelConfig,
}
```

## Benefits of Migration

1. **Reduced Client Bundle Size**
   - Remove ~50KB+ of prompt enhancement code
   - Faster page loads, especially on mobile

2. **Centralized Logic**
   - All prompt logic in one place (backend)
   - Easier to update without client deployments
   - Consistent behavior across all clients

3. **Better Security**
   - Prompt templates stay server-side
   - Can't be reverse-engineered from client code

4. **Easier Maintenance**
   - Update prompt strategies without client releases
   - Can A/B test different prompt approaches
   - Better monitoring and metrics

5. **Simpler Client Code**
   - Client becomes a thin UI layer
   - Less complex logic to maintain
   - Easier to test

## Implementation Complexity

### Low Risk Areas
- ✅ Layout analysis is pure TypeScript (text analysis)
- ✅ Prompt templates are static strings
- ✅ Social media detection is simple pattern matching

### Medium Risk Areas
- ⚠️ Prompt enhancement has dependencies on component types
  - **Solution:** Create shared type definitions
- ⚠️ Need to ensure Node.js compatibility
  - **Solution:** Most utilities are already Node.js compatible

### High Risk Areas
- ❌ None identified - migration is straightforward

## Recommended Approach: Clean Break Migration

### Phase 1: Shared Type Definitions (0.5 days)
1. Create shared types in both client and backend
2. Update components to use shared types
3. Ensure type compatibility

### Phase 2: Copy Utilities to Backend (1 day)
1. Copy all prompt utilities to backend
2. Update imports to use shared types (not component imports)
3. Verify Node.js compatibility

### Phase 3: Update Worker (1 day)
1. Update worker to perform prompt enhancement
2. Add layout analysis for infographic mode
3. Update payload handling

### Phase 4: Update API (1 day)
1. Update API to accept new payload structure
2. **NO backward compatibility** - reject old format
3. Add comprehensive validation

### Phase 5: Update Client (1 day)
1. Remove prompt enhancement logic
2. Remove layout analysis logic
3. Update to send raw inputs only

### Phase 6: Update Components (0.5 days)
1. Update components to use shared types
2. Re-export types for compatibility

### Phase 7: Testing (2-3 days)
1. Unit tests for all components
2. Integration tests
3. End-to-end tests
4. Test all modes and configurations

### Phase 8: Coordinated Deployment (1 day)
1. Deploy backend and client together (or backend first with feature flag)
2. Monitor for issues
3. Have rollback plan ready

**Total Timeline: ~7-9 days**

## Clean Break Strategy (No Backward Compatibility)

The migration uses a **clean break** approach:

- **Old Client:** Will receive 400 error with clear message
- **New Client:** Sends `customPrompt` + other fields → Worker enhances it

**Benefits:**
- No legacy code to maintain
- Simpler implementation (single code path)
- Forces all clients to update
- Clearer error messages

**Deployment:**
- Backend and client must deploy together (or backend first with feature flag)
- Old clients will break until updated
- Have rollback plan ready

## Files to Review

### Client-Side (kawaii-meme-maker-2000)
- `hooks/useImageGeneration.ts` - Main hook that needs updating
- `utils/promptEnhancer.ts` - Core enhancement logic
- `utils/layoutAnalyzer.ts` - Layout analysis logic
- `utils/promptEnhancers/` - Mode-specific handlers
- `utils/prompts/` - Prompt templates and factories
- `services/gemini.ts` - **DELETE** (unused)

### Backend (meowacc)
- `worker/src/index.ts` - Worker that processes jobs
- `src/index.ts` - API endpoints
- `src/services/geminiClient.ts` - Gemini API client (already exists)

## Next Steps

1. ✅ Review clean migration plan (`MIGRATION_PLAN_CLEAN.md`)
2. ⏭️ Create feature branch for migration
3. ⏭️ Start Phase 1: Create shared type definitions
4. ⏭️ Proceed through phases sequentially
5. ⏭️ Test thoroughly before deployment
6. ⏭️ Coordinate backend + client deployment
7. ⏭️ Monitor and have rollback plan ready

## Important Notes

⚠️ **Breaking Change:** This migration will break old clients. All clients must update to new format.

⚠️ **Deployment Coordination:** Backend and client must deploy together (or use feature flag).

⚠️ **No Rollback Window:** Once deployed, old clients will not work. Have rollback plan ready.

✅ **Benefits:** Cleaner codebase, no legacy complexity, easier maintenance.

## Key Decisions

1. **No Backward Compatibility**
   - Decision: Clean break - old clients will break
   - Rationale: Prevents legacy complexity and collisions
   - Impact: Must coordinate backend + client deployment

2. **Shared Type Definitions**
   - Decision: Create identical types in both client and backend
   - Rationale: Ensures type compatibility and single source of truth
   - Location: `src/types/prompts.ts` in both projects

3. **API Versioning**
   - Decision: Update existing `/v1/ai/generate` endpoint
   - Rationale: Clean break doesn't need versioning
   - Alternative: Could use `/v2/ai/generate` if preferred

4. **Performance Impact**
   - Expected: <100ms overhead in worker (prompt enhancement is fast)
   - Layout analysis: <50ms (text analysis)
   - Total overhead: <100ms (negligible)

5. **Deployment Strategy**
   - Decision: Coordinated deployment (backend + client together)
   - Alternative: Feature flag approach for safer rollout
   - Recommendation: Coordinated deployment with rollback plan

