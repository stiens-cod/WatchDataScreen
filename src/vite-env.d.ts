/// <reference types="vite/client" />

declare const __APP_DATA_SOURCE__: string;

interface ImportMetaEnv {
  readonly VITE_DATA_SOURCE?: 'mock' | 'api';
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
