// Type declarations for @google/genai
declare module '@google/genai' {
  export class GoogleGenAI {
    constructor(config: { apiKey: string });
    models: {
      generateContent(params: {
        model: string;
        contents: {
          parts: Array<{
            inlineData?: {
              data: string;
              mimeType: string;
            };
            text?: string;
          }>;
        };
      }): Promise<{
        candidates?: Array<{
          content?: {
            parts?: Array<{
              inlineData?: {
                data: string;
              };
              text?: string;
            }>;
          };
        }>;
      }>;
      generateContentStream(params: {
        model: string;
        contents: {
          parts: Array<{
            inlineData?: {
              data: string;
              mimeType: string;
            };
            text?: string;
          }>;
        };
        config?: {
          thinkingConfig?: {
            thinkingBudget: number;
          };
        };
      }): AsyncIterable<{
        text?: string | undefined;
      }>;
    };
  }
}

