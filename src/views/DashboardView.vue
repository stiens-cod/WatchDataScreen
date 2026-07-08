<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import BarRankingChart from '../charts/BarRankingChart.vue';
import LineTrendChart from '../charts/LineTrendChart.vue';
import MapOverviewChart from '../charts/MapOverviewChart.vue';
import PieStatusChart from '../charts/PieStatusChart.vue';
import RadarAbilityChart from '../charts/RadarAbilityChart.vue';
import BasePanel from '../components/BasePanel.vue';
import MetricCard from '../components/MetricCard.vue';
import ScreenHeader from '../components/ScreenHeader.vue';
import BigScreenLayout from '../layouts/BigScreenLayout.vue';
import { useDashboardStore } from '../stores/dashboardStore';
import { formatDateTime } from '../utils/format';

const store = useDashboardStore();
const currentTime = ref(formatDateTime());
let timer: number | null = null;

const dashboard = computed(() => store.data);

onMounted(async () => {
  await store.loadDashboard();
  store.connectStream();
  timer = window.setInterval(() => {
    currentTime.value = formatDateTime();
  }, 1000);
});

onBeforeUnmount(() => {
  if (timer) {
    window.clearInterval(timer);
  }
  store.disconnectStream();
});
</script>

<template>
  <BigScreenLayout>
    <main class="dashboard-screen">
      <ScreenHeader
        :title="dashboard?.title ?? '监控数据大屏'"
        :subtitle="dashboard?.subtitle ?? 'WatchDataScreen'"
        :current-time="currentTime"
      />

      <section class="snapshot-bar">
        <span>最新采样时间：{{ dashboard?.latestTimestamp ?? '--' }}</span>
        <span>数据来源：MySQL 实时聚合</span>
      </section>

      <section class="metrics-grid">
        <MetricCard
          v-for="metric in dashboard?.summaryMetrics ?? []"
          :key="metric.key"
          :metric="metric"
        />
      </section>

      <section v-if="dashboard" class="content-grid">
        <div class="left-column">
          <BasePanel title="CPU 趋势" subtitle="CPU Trend" accent="cyan">
            <LineTrendChart :data="dashboard.trendData" />
          </BasePanel>
          <BasePanel title="指标占比" subtitle="Metric Distribution" accent="lime">
            <PieStatusChart :data="dashboard.categoryDistribution" />
          </BasePanel>
        </div>

        <div class="center-column">
          <BasePanel title="主机运行态势" subtitle="Host Overview" accent="blue">
            <MapOverviewChart :data="dashboard.overviewNodes" />
          </BasePanel>
        </div>

        <div class="right-column">
          <BasePanel title="主机排行" subtitle="Host Ranking" accent="orange">
            <BarRankingChart :data="dashboard.rankingData" />
          </BasePanel>
          <BasePanel title="健康雷达" subtitle="Health Radar" accent="cyan">
            <RadarAbilityChart :data="dashboard.radarData" />
          </BasePanel>
        </div>
      </section>

      <section v-if="dashboard" class="bottom-grid">
        <BasePanel title="实时动态" subtitle="Realtime Activity" accent="blue">
          <div class="activity-list">
            <article
              v-for="activity in dashboard.activityList"
              :key="activity.id"
              class="activity-item"
              :class="activity.level"
            >
              <div>
                <h4>{{ activity.title }}</h4>
                <p>{{ activity.description }}</p>
              </div>
              <span>{{ activity.timestamp }}</span>
            </article>
          </div>
        </BasePanel>
      </section>

      <section v-if="store.loading" class="status-layer">监控数据加载中...</section>
      <section v-else-if="store.error" class="status-layer error">{{ store.error }}</section>
    </main>
  </BigScreenLayout>
</template>

<style scoped>
.dashboard-screen {
  position: relative;
  display: grid;
  grid-template-rows: auto auto auto minmax(0, 1fr) 250px;
  gap: 20px;
  width: 100%;
  height: 100%;
  padding: 32px;
  background:
    linear-gradient(180deg, rgb(6 12 20 / 92%), rgb(5 10 17 / 96%)),
    radial-gradient(circle at top, rgb(74 125 255 / 12%), transparent 30%);
}

.dashboard-screen::before,
.dashboard-screen::after {
  position: absolute;
  inset: 18px;
  border: 1px solid rgb(89 240 255 / 10%);
  pointer-events: none;
  content: '';
}

.dashboard-screen::after {
  inset: 0;
  border: none;
  background:
    linear-gradient(90deg, rgb(89 240 255 / 2%) 1px, transparent 1px),
    linear-gradient(rgb(89 240 255 / 2%) 1px, transparent 1px);
  background-size: 32px 32px;
  mask-image: linear-gradient(180deg, black, rgb(0 0 0 / 30%));
}

.snapshot-bar {
  display: flex;
  justify-content: space-between;
  padding: 10px 16px;
  border: 1px solid rgb(89 240 255 / 14%);
  border-radius: 14px;
  background: rgb(9 25 41 / 72%);
  color: var(--text-secondary);
  font-size: 13px;
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}

.content-grid {
  display: grid;
  grid-template-columns: 380px minmax(0, 1fr) 380px;
  gap: 20px;
  min-height: 0;
  overflow: hidden;
}

.left-column,
.right-column {
  display: grid;
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: 20px;
  min-height: 0;
}

.center-column > * {
  height: 100%;
}

.bottom-grid {
  min-height: 0;
  overflow: hidden;
}

.activity-list {
  display: grid;
  gap: 12px;
  height: 100%;
  overflow: auto;
  padding-right: 4px;
}

.activity-item {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  padding: 14px 16px;
  border: 1px solid rgb(113 208 255 / 16%);
  border-radius: 16px;
  background: rgb(9 25 41 / 82%);
}

.activity-item h4,
.activity-item p {
  margin: 0;
}

.activity-item h4 {
  margin-bottom: 8px;
  font-size: 15px;
}

.activity-item p {
  color: var(--text-secondary);
  font-size: 13px;
}

.activity-item span {
  color: var(--text-muted);
  font-size: 12px;
  white-space: nowrap;
}

.activity-item.info {
  border-color: rgb(89 240 255 / 18%);
}

.activity-item.warn {
  border-color: rgb(255 176 92 / 28%);
}

.activity-item.error {
  border-color: rgb(255 107 139 / 28%);
}

.status-layer {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background: rgb(4 10 18 / 82%);
  color: var(--text-primary);
  font-size: 26px;
  z-index: 2;
}

.status-layer.error {
  color: var(--danger);
}
</style>
