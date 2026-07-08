<script setup lang="ts">
import { computed } from 'vue';
import type { SummaryMetric } from '../types/dashboard';
import { formatCompactNumber, formatPercent } from '../utils/format';

const props = defineProps<{
  metric: SummaryMetric;
}>();

const trendText = computed(() => {
  if (props.metric.trend === 'flat') {
    return '持平';
  }

  return props.metric.trend === 'up' ? '上升' : '下降';
});
</script>

<template>
  <article class="metric-card" data-testid="metric-card">
    <p class="metric-label">{{ metric.label }}</p>
    <div class="metric-row">
      <strong>{{ formatCompactNumber(metric.value) }}{{ metric.unit }}</strong>
      <span class="metric-trend" :class="metric.trend">
        {{ trendText }} {{ formatPercent(metric.delta) }}
      </span>
    </div>
  </article>
</template>

<style scoped>
.metric-card {
  min-width: 0;
  padding: 18px 20px;
  border: 1px solid rgb(113 208 255 / 22%);
  border-radius: 20px;
  background:
    linear-gradient(145deg, rgb(14 40 67 / 90%), rgb(9 21 38 / 92%)),
    linear-gradient(135deg, rgb(89 240 255 / 10%), transparent 60%);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 5%);
}

.metric-label {
  margin: 0 0 14px;
  color: var(--text-secondary);
  font-size: 14px;
}

.metric-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
}

.metric-row strong {
  color: var(--text-primary);
  font-size: 34px;
  line-height: 1;
}

.metric-trend {
  font-size: 13px;
  white-space: nowrap;
}

.metric-trend.up {
  color: var(--success);
}

.metric-trend.down {
  color: var(--danger);
}

.metric-trend.flat {
  color: var(--text-secondary);
}
</style>
