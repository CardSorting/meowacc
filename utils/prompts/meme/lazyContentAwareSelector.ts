/**
 * Lazy Content-Aware Selector
 * Provides lazy loading of content-aware selection to break circular dependencies
 * Separated for better separation of concerns
 */

import { MemeVariant } from '../types';

/**
 * Type definition for content-aware selector module
 */
type ContentAwareSelector = {
  selectContentAwareVariant: (
    logContent?: string,
    customPrompt?: string,
    minConfidence?: number
  ) => MemeVariant;
};

let contentAwareSelector: ContentAwareSelector | null = null;

/**
 * Gets the content-aware selector module (lazy loaded)
 * This breaks circular dependencies by deferring the import until runtime
 */
export function getContentAwareSelector(): ContentAwareSelector {
  if (!contentAwareSelector) {
    // Dynamic import only when content-aware selection is actually needed
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    contentAwareSelector = require('./contentAwareSelector') as ContentAwareSelector;
  }
  return contentAwareSelector;
}

