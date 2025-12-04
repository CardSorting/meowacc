# Defensive API Handling - Implementation Summary

## Overview

This document describes the comprehensive defensive guardrails added to prevent JSON parsing errors and improve API error handling across the application.

## Problem

The application was experiencing `SyntaxError: Unexpected token '<', "<!DOCTYPE "... is not valid JSON` errors when the server returned HTML error pages instead of JSON responses. This occurred when:
- API endpoints were unavailable (404)
- Server returned HTML error pages
- Network issues caused redirects to error pages
- CORS issues
- Backend service was down

## Solution

### 1. Safe JSON Parsing Utility (`utils/apiHelpers.ts`)

Created a comprehensive utility module with defensive parsing functions:

#### `safeJsonParse<T>(response, options)`
- Checks Content-Type header before parsing
- Handles HTML error pages gracefully
- Returns structured result with success/error status
- Provides detailed error messages
- Preserves raw text for debugging

**Features:**
- Content-Type validation
- HTML detection
- Graceful error handling
- Detailed logging (configurable)

#### `validateApiUrl(url)`
- Validates URL format
- Checks protocol (http/https)
- Normalizes URLs (removes trailing slashes)
- Returns validation result with error messages

#### `isNetworkError(error)`
- Detects network-level errors (not server errors)
- Identifies fetch API errors
- Helps distinguish network issues from business logic errors

#### `safeFetch(url, options, retryOptions)`
- Enhanced fetch with automatic retry logic
- Exponential backoff for retries
- Network error detection
- Request/response logging (development only)
- Configurable retry behavior

#### `createResponseValidator<T>(requiredFields)`
- Type-safe response structure validation
- Ensures required fields are present
- Prevents runtime errors from missing data

#### `logApiCall(method, url, options)`
- Development-only logging
- Truncates large request/response bodies
- Includes timing information
- Helps with debugging

### 2. Updated `useImageGeneration` Hook

**Changes:**
- ✅ API URL validation on module load
- ✅ Safe JSON parsing for all API responses
- ✅ Response structure validation
- ✅ Network error detection
- ✅ Improved error messages
- ✅ Better error categorization

**Error Handling:**
- Detects HTML error pages
- Provides specific error messages for different failure types
- Handles network errors separately from business logic errors
- Validates response structure before using data

### 3. Updated Archive Service

**Changes:**
- ✅ Safe JSON parsing
- ✅ API URL validation
- ✅ Better error messages
- ✅ Graceful degradation (doesn't block user flow)

### 4. Error Message Improvements

**Before:**
```
Failed to parse error response: SyntaxError: Unexpected token '<'
```

**After:**
```
Server returned HTML instead of JSON (404). The API may be unavailable or returning an error page.
```

**Error Categories:**
- Network errors: Connection issues
- HTML responses: API unavailable
- Authentication errors: Sign in required
- Validation errors: Invalid response structure
- Business logic errors: Specific API error messages

## Defensive Guardrails Added

### 1. Content-Type Checking
- Always checks `Content-Type` header before parsing
- Handles non-JSON responses gracefully
- Detects HTML error pages

### 2. Response Structure Validation
- Validates required fields before use
- Type-safe validation with TypeScript
- Prevents runtime errors from missing data

### 3. API URL Validation
- Validates URL format on module load
- Checks protocol (http/https)
- Normalizes URLs
- Provides fallback URLs

### 4. Network Error Detection
- Distinguishes network errors from server errors
- Provides appropriate error messages
- Helps with debugging connection issues

### 5. Request/Response Logging
- Development-only logging
- Truncates large payloads
- Includes timing information
- Helps with debugging

### 6. Graceful Error Handling
- Never crashes on parse errors
- Always provides user-friendly error messages
- Preserves error context for debugging
- Handles edge cases (empty responses, malformed JSON, etc.)

## Usage Examples

### Safe JSON Parsing

```typescript
import { safeJsonParse } from '../utils/apiHelpers';

const response = await fetch('/api/endpoint');
const parseResult = await safeJsonParse<MyResponseType>(response);

if (parseResult.success && parseResult.data) {
  // Use parseResult.data safely
  console.log(parseResult.data);
} else {
  // Handle error
  console.error(parseResult.error);
  // parseResult.rawText contains the raw response if needed
}
```

### Response Validation

```typescript
import { createResponseValidator } from '../utils/apiHelpers';

const validator = createResponseValidator<{ jobId: string; status: string }>(['jobId', 'status']);

if (validator(data)) {
  // TypeScript knows data has jobId and status
  console.log(data.jobId, data.status);
}
```

### API URL Validation

```typescript
import { validateApiUrl } from '../utils/apiHelpers';

const validation = validateApiUrl(apiUrl);
if (!validation.valid) {
  console.error(validation.error);
  // Use fallback URL
}
const normalizedUrl = validation.normalized || fallbackUrl;
```

## Testing Recommendations

1. **Test HTML Error Pages:**
   - Simulate 404 responses returning HTML
   - Verify graceful handling

2. **Test Network Errors:**
   - Simulate network failures
   - Verify appropriate error messages

3. **Test Invalid JSON:**
   - Send malformed JSON responses
   - Verify error handling

4. **Test Missing Fields:**
   - Send responses missing required fields
   - Verify validation catches issues

5. **Test API URL Validation:**
   - Test invalid URLs
   - Test missing URLs
   - Verify fallback behavior

## Benefits

1. **No More JSON Parse Errors:** All JSON parsing is now safe and handles non-JSON responses
2. **Better Error Messages:** Users see helpful, actionable error messages
3. **Improved Debugging:** Detailed logging helps identify issues quickly
4. **Type Safety:** Response validation ensures data structure matches expectations
5. **Graceful Degradation:** Errors don't crash the application
6. **Network Resilience:** Better handling of network issues

## Files Modified

- `utils/apiHelpers.ts` (new file)
- `hooks/useImageGeneration.ts`
- `services/archive.ts`

## Future Improvements

1. Add retry logic with exponential backoff for transient errors
2. Add request timeout handling
3. Add circuit breaker pattern for failing endpoints
4. Add metrics/analytics for error tracking
5. Add user-friendly error recovery suggestions

