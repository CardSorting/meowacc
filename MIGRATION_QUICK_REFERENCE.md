# Migration Quick Reference

## Key Differences: Before vs After

### API Payload

**Before (Client sends enhanced prompt):**
```typescript
POST /v1/ai/generate
{
  image: string,
  prompt: string,  // Already enhanced by client
  mode?: string,
  variant?: string,
  intensity?: number,
  mangaPanelConfig?: object,
}
```

**After (Client sends raw inputs):**
```typescript
POST /v1/ai/generate
{
  image: string,
  customPrompt?: string,      // Raw user prompt
  logContent?: string,         // Analysis log
  mode?: ModeType,
  variant?: InfographicVariant,
  intensity?: InfographicIntensity,
  mangaPanelConfig?: MangaPanelConfig,
}
```

### Processing Flow

**Before:**
```
Client → Enhances Prompt → API → Worker → Gemini API
```

**After:**
```
Client → Sends Raw Inputs → API → Worker → Enhances Prompt → Gemini API
```

### Code Locations

| Component | Before | After |
|-----------|--------|-------|
| Prompt Enhancement | `kawaii-meme-maker-2000/utils/promptEnhancer.ts` | `meowacc/src/utils/promptEnhancer.ts` |
| Layout Analysis | `kawaii-meme-maker-2000/utils/layoutAnalyzer.ts` | `meowacc/src/utils/layoutAnalyzer.ts` |
| Type Definitions | `components/ModeSelector.tsx` | `src/types/prompts.ts` (shared) |

### Client Changes

**Removed from Client:**
- ❌ `enhancePrompt()` call
- ❌ `analyzeLayout()` call
- ❌ Prompt validation (`getModeKeywords()`)
- ❌ All prompt enhancement imports

**Kept in Client:**
- ✅ Mode validation (for UI)
- ✅ User input collection
- ✅ Job polling
- ✅ Error handling

### Backend Changes

**Added to Worker:**
- ✅ `enhancePrompt()` call
- ✅ `analyzeLayout()` call (for infographic mode)
- ✅ Prompt validation
- ✅ All prompt enhancement logic

**Updated in API:**
- ✅ New payload structure
- ✅ Validation for new fields
- ✅ **NO backward compatibility** - rejects old format

## Breaking Changes

1. **API Payload Structure**
   - Old: `{ image, prompt, ... }`
   - New: `{ image, customPrompt, logContent, mode, ... }`
   - Old clients will receive 400 error

2. **Required Fields**
   - Old: `image` and `prompt` required
   - New: Only `image` required (prompt enhancement happens in backend)

3. **Type Definitions**
   - Old: Types in `components/ModeSelector.tsx`
   - New: Types in `src/types/prompts.ts` (shared)

## Migration Checklist

### Backend
- [ ] Create `meowacc/src/types/prompts.ts`
- [ ] Copy prompt utilities to `meowacc/src/utils/`
- [ ] Update imports in copied utilities
- [ ] Update worker `processGenerateJob()`
- [ ] Update API endpoint `/v1/ai/generate`
- [ ] Remove old `prompt` field support
- [ ] Add validation for new payload

### Client
- [ ] Create `kawaii-meme-maker-2000/src/types/prompts.ts`
- [ ] Update components to use shared types
- [ ] Remove prompt enhancement from `useImageGeneration.ts`
- [ ] Update request payload
- [ ] Remove unused imports
- [ ] Delete `services/gemini.ts`

## Deployment

**Critical:** Backend and client must deploy together (or backend first with feature flag).

**Rollback Plan:**
- If issues occur, rollback both backend and client
- Old format will not work with new backend
- New format will not work with old backend

## Testing

**Test Scenarios:**
1. ✅ Standard mode with custom prompt
2. ✅ Infographic mode with layout analysis
3. ✅ Manga panel mode with config
4. ✅ Meme mode
5. ✅ Error handling (missing fields, invalid mode)
6. ✅ Full end-to-end flow

## Files to Review

### Must Update
- `meowacc/worker/src/index.ts` - Worker processing
- `meowacc/src/index.ts` - API endpoint
- `kawaii-meme-maker-2000/hooks/useImageGeneration.ts` - Client hook

### Must Create
- `meowacc/src/types/prompts.ts` - Shared types
- `kawaii-meme-maker-2000/src/types/prompts.ts` - Shared types

### Must Copy
- All files in `kawaii-meme-maker-2000/utils/promptEnhancers/`
- All files in `kawaii-meme-maker-2000/utils/prompts/`
- `kawaii-meme-maker-2000/utils/promptEnhancer.ts`
- `kawaii-meme-maker-2000/utils/layoutAnalyzer.ts`
- `kawaii-meme-maker-2000/utils/socialMediaDetector.ts`
- `kawaii-meme-maker-2000/utils/promptTemplates.ts`

### Can Delete
- `kawaii-meme-maker-2000/services/gemini.ts` (unused)

## Common Issues & Solutions

### Issue: Type Mismatches
**Solution:** Ensure identical type definitions in both client and backend

### Issue: Import Errors
**Solution:** Update all imports to use `../types/prompts` instead of component imports

### Issue: Node.js Compatibility
**Solution:** Remove any browser-specific APIs, use Node.js alternatives

### Issue: Deployment Timing
**Solution:** Use feature flag or coordinate deployment

## Questions?

Refer to:
- `MIGRATION_PLAN_CLEAN.md` - Detailed step-by-step plan
- `MIGRATION_SUMMARY.md` - Executive summary

