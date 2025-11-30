/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ARCHIVE_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// Declare process.env for Vite's define replacement
declare namespace NodeJS {
  interface ProcessEnv {
    readonly API_KEY?: string;
    readonly GEMINI_API_KEY?: string;
  }
}

// Global process for Vite's define replacement
declare const process: {
  env: NodeJS.ProcessEnv;
};

// Web Share API type definitions
interface Navigator {
  share?: (data: ShareData) => Promise<void>;
  canShare?: (data?: ShareData) => boolean;
}

interface ShareData {
  title?: string;
  text?: string;
  url?: string;
  files?: File[];
}

