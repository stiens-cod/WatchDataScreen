import { defineStore } from 'pinia';
import { createDashboardStream, fetchDashboardData } from '../services/dashboardService';
import type { DashboardData } from '../types/dashboard';

interface DashboardState {
  data: DashboardData | null;
  loading: boolean;
  error: string | null;
  stream: EventSource | null;
}

export const useDashboardStore = defineStore('dashboard', {
  state: (): DashboardState => ({
    data: null,
    loading: false,
    error: null,
    stream: null,
  }),
  actions: {
    async loadDashboard() {
      this.loading = true;
      this.error = null;
      try {
        this.data = await fetchDashboardData();
      } catch (error) {
        this.error = error instanceof Error ? error.message : '加载监控数据失败';
      } finally {
        this.loading = false;
      }
    },
    connectStream() {
      if (this.stream) {
        return;
      }
      this.stream = createDashboardStream((payload) => {
        this.data = payload;
      });
    },
    disconnectStream() {
      this.stream?.close();
      this.stream = null;
    },
  },
});
