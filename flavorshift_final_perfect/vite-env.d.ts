/// <reference types="vite/client" />

declare namespace NodeJS {
  interface ProcessEnv {
    API_KEY?: string;
    GEMINI_API_KEY?: string;
    FOODOscope_API_KEY?: string;
  }
}

interface ImportMetaEnv {
  VITE_FLAVORDB_API_KEY?: string;
  VITE_FLAVORDB_API_BASE?: string;
  VITE_RECIPEDB_API_KEY?: string;
  VITE_RECIPEDB_API_BASE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
