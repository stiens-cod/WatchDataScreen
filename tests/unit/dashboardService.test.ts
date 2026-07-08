import { beforeEach, describe, expect, it, vi } from 'vitest';
import { dashboardMock } from '../../src/mocks/dashboardMock';

vi.mock('../../src/services/dataSource', () => ({
  getDataSourceMode: () => 'mock',
}));

describe('dashboardService', () => {
  beforeEach(() => {
    vi.resetModules();
  });

  it('returns dashboard data in mock mode', async () => {
    const { fetchDashboardData } = await import('../../src/services/dashboardService');
    const result = await fetchDashboardData();

    expect(result.title).toBe(dashboardMock.title);
    expect(result.summaryMetrics).toHaveLength(4);
    expect(result.rankingData[0].city).toBe('host003');
  });
});
