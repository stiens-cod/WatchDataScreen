export type DataSourceMode = 'mock' | 'api';

export function getDataSourceMode(): DataSourceMode {
  const mode = import.meta.env.VITE_DATA_SOURCE ?? __APP_DATA_SOURCE__ ?? 'api';
  return mode === 'mock' ? 'mock' : 'api';
}
