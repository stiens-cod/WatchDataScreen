export interface SummaryMetric {
  key: string;
  label: string;
  value: number;
  unit: string;
  delta: number;
  trend: 'up' | 'down' | 'flat';
}

export interface TrendPoint {
  time: string;
  value: number;
}

export interface CategoryItem {
  name: string;
  value: number;
}

export interface RankingItem {
  city: string;
  value: number;
}

export interface RadarIndicator {
  name: string;
  max: number;
}

export interface RadarDataset {
  indicators: RadarIndicator[];
  values: number[];
}

export interface ActivityItem {
  id: string;
  level: 'info' | 'warn' | 'error';
  title: string;
  timestamp: string;
  description: string;
}

export interface OverviewNode {
  name: string;
  x: number;
  y: number;
  value: number;
}

export interface DashboardData {
  title: string;
  subtitle: string;
  latestTimestamp?: string;
  summaryMetrics: SummaryMetric[];
  trendData: TrendPoint[];
  categoryDistribution: CategoryItem[];
  rankingData: RankingItem[];
  radarData: RadarDataset;
  activityList: ActivityItem[];
  overviewNodes: OverviewNode[];
}
