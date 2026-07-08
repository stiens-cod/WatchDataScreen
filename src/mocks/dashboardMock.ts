import type { DashboardData } from '../types/dashboard';

export const dashboardMock: DashboardData = {
  title: '监控数据大屏',
  subtitle: 'WatchDataScreen',
  latestTimestamp: '2026-07-08 10:00:00',
  summaryMetrics: [
    { key: 'hosts', label: '在线主机数', value: 20, unit: '', delta: 0, trend: 'flat' },
    { key: 'alerts', label: '实时告警数', value: 3, unit: '', delta: 12.5, trend: 'up' },
    { key: 'cpu', label: '平均CPU使用率', value: 61.2, unit: '%', delta: 3.4, trend: 'up' },
    { key: 'disk', label: '平均磁盘利用率', value: 47.8, unit: '%', delta: -2.1, trend: 'down' },
  ],
  trendData: [
    { time: '07-08 00:00', value: 42 },
    { time: '07-08 02:00', value: 48 },
    { time: '07-08 04:00', value: 53 },
    { time: '07-08 06:00', value: 59 },
    { time: '07-08 08:00', value: 64 },
    { time: '07-08 10:00', value: 61 },
  ],
  categoryDistribution: [
    { name: 'CPU', value: 66 },
    { name: '内存', value: 55 },
    { name: '网络', value: 41 },
    { name: '负载', value: 36 },
    { name: '进程', value: 22 },
    { name: '磁盘', value: 48 },
  ],
  rankingData: [
    { city: 'host003', value: 88 },
    { city: 'host011', value: 84 },
    { city: 'host015', value: 81 },
    { city: 'host002', value: 76 },
    { city: 'host009', value: 73 },
    { city: 'host018', value: 68 },
  ],
  radarData: {
    indicators: [
      { name: 'CPU稳定', max: 100 },
      { name: '内存健康', max: 100 },
      { name: '网络吞吐', max: 100 },
      { name: '磁盘健康', max: 100 },
      { name: '负载表现', max: 100 },
      { name: '进程状态', max: 100 },
    ],
    values: [61, 74, 57, 69, 65, 82],
  },
  activityList: [
    { id: '1', level: 'info', title: '监控快照已刷新', timestamp: '10:00:00', description: '当前监控快照已同步到最新窗口。' },
    { id: '2', level: 'warn', title: '部分主机 CPU 偏高', timestamp: '10:00:00', description: '建议优先检查高负载主机和业务峰值。' },
    { id: '3', level: 'info', title: '磁盘指标同步完成', timestamp: '10:00:00', description: '磁盘与性能指标已成功合并到当前面板。' },
    { id: '4', level: 'error', title: '发现阈值告警', timestamp: '10:00:00', description: '至少一台主机存在超阈值监控项。' },
  ],
  overviewNodes: [
    { name: 'host003', x: 18, y: 60, value: 88 },
    { name: 'host011', x: 30, y: 42, value: 84 },
    { name: 'host015', x: 42, y: 70, value: 81 },
    { name: 'host002', x: 54, y: 28, value: 76 },
    { name: 'host009', x: 66, y: 48, value: 73 },
    { name: 'host018', x: 24, y: 32, value: 68 },
  ],
};
