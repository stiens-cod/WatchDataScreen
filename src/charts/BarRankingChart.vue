<script setup lang="ts">
import * as echarts from 'echarts';
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import type { RankingItem } from '../types/dashboard';

const props = defineProps<{
  data: RankingItem[];
}>();

const chartRef = ref<HTMLDivElement | null>(null);
let chart: echarts.ECharts | null = null;

function renderChart() {
  if (!chartRef.value) {
    return;
  }

  chart ??= echarts.init(chartRef.value);
  chart.setOption({
    grid: { top: 16, left: 24, right: 18, bottom: 12, containLabel: true },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    xAxis: {
      type: 'value',
      axisLabel: { color: '#8ec5df' },
      splitLine: { lineStyle: { color: 'rgba(126,174,255,0.12)' } },
    },
    yAxis: {
      type: 'category',
      data: props.data.map((item) => item.city),
      axisLabel: { color: '#ccefff' },
    },
    series: [
      {
        type: 'bar',
        data: props.data.map((item) => item.value),
        barWidth: 14,
        itemStyle: {
          borderRadius: [0, 8, 8, 0],
          color: new echarts.graphic.LinearGradient(1, 0, 0, 0, [
            { offset: 0, color: '#4a7dff' },
            { offset: 1, color: '#59f0ff' },
          ]),
        },
      },
    ],
  });
}

function resizeChart() {
  chart?.resize();
}

onMounted(() => {
  renderChart();
  window.addEventListener('resize', resizeChart);
});

watch(() => props.data, renderChart, { deep: true });

onBeforeUnmount(() => {
  window.removeEventListener('resize', resizeChart);
  chart?.dispose();
});
</script>

<template>
  <div ref="chartRef" class="chart-box"></div>
</template>

<style scoped>
.chart-box {
  width: 100%;
  height: 100%;
  min-height: 0;
}
</style>
