<script setup lang="ts">
import * as echarts from 'echarts';
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import type { RadarDataset } from '../types/dashboard';

const props = defineProps<{
  data: RadarDataset;
}>();

const chartRef = ref<HTMLDivElement | null>(null);
let chart: echarts.ECharts | null = null;

function renderChart() {
  if (!chartRef.value) {
    return;
  }

  chart ??= echarts.init(chartRef.value);
  chart.setOption({
    radar: {
      indicator: props.data.indicators,
      splitNumber: 4,
      axisName: { color: '#ccefff' },
      splitLine: { lineStyle: { color: 'rgba(126,174,255,0.16)' } },
      splitArea: { areaStyle: { color: ['transparent'] } },
      axisLine: { lineStyle: { color: 'rgba(126,174,255,0.16)' } },
    },
    series: [
      {
        type: 'radar',
        data: [
          {
            value: props.data.values,
            areaStyle: { color: 'rgba(89,240,255,0.22)' },
            lineStyle: { color: '#59f0ff', width: 2 },
            itemStyle: { color: '#78ffba' },
          },
        ],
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
