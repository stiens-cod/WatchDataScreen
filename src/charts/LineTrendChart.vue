<script setup lang="ts">
import * as echarts from 'echarts';
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import type { TrendPoint } from '../types/dashboard';

const props = defineProps<{
  data: TrendPoint[];
}>();

const chartRef = ref<HTMLDivElement | null>(null);
let chart: echarts.ECharts | null = null;

function renderChart() {
  if (!chartRef.value) {
    return;
  }

  chart ??= echarts.init(chartRef.value);
  chart.setOption({
    grid: { top: 30, left: 12, right: 12, bottom: 12, containLabel: true },
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: props.data.map((item) => item.time),
      axisLine: { lineStyle: { color: '#315779' } },
      axisLabel: { color: '#8ec5df' },
    },
    yAxis: {
      type: 'value',
      splitLine: { lineStyle: { color: 'rgba(126,174,255,0.12)' } },
      axisLabel: { color: '#8ec5df' },
    },
    series: [
      {
        type: 'line',
        smooth: true,
        data: props.data.map((item) => item.value),
        showSymbol: false,
        lineStyle: { width: 3, color: '#59f0ff' },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(89,240,255,0.35)' },
            { offset: 1, color: 'rgba(89,240,255,0.02)' },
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
  <div ref="chartRef" class="chart-box" data-testid="chart-container"></div>
</template>

<style scoped>
.chart-box {
  width: 100%;
  height: 100%;
  min-height: 0;
}
</style>
