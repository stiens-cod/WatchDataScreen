import { dashboardMock } from '../mocks/dashboardMock';
import { logger } from '../logs/logger';
import type { DashboardData } from '../types/dashboard';
import { getDataSourceMode } from './dataSource';
import { http } from './http';

export async function fetchDashboardData(): Promise<DashboardData> {
  const mode = getDataSourceMode();
  logger.info('Fetching dashboard data', { mode });

  if (mode === 'mock') {
    return Promise.resolve(structuredClone(dashboardMock));
  }

  const response = await http.get<DashboardData>('/dashboard');
  return response.data;
}

export function createDashboardStream(onMessage: (payload: DashboardData) => void) {
  if (getDataSourceMode() === 'mock') {
    return null;
  }

  const stream = new EventSource('/api/dashboard/stream');
  stream.addEventListener('snapshot', (event) => {
    try {
      onMessage(JSON.parse((event as MessageEvent).data) as DashboardData);
    } catch (error) {
      logger.error('Failed to parse dashboard stream payload', { error });
    }
  });
  stream.onerror = () => {
    logger.warn('Dashboard stream connection interrupted');
  };
  return stream;
}
