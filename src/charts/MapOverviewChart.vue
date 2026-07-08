<script setup lang="ts">
import { computed } from 'vue';
import type { OverviewNode } from '../types/dashboard';

const props = defineProps<{
  data: OverviewNode[];
}>();

const maxValue = computed(() => Math.max(...props.data.map((item) => item.value), 1));
</script>

<template>
  <div class="overview-stage" data-testid="chart-container">
    <div class="rings rings-a"></div>
    <div class="rings rings-b"></div>
    <div class="grid-overlay"></div>
    <div
      v-for="node in data"
      :key="node.name"
      class="node"
      :style="{
        left: `${node.x}%`,
        top: `${node.y}%`,
        '--node-scale': `${0.7 + node.value / maxValue / 1.8}`,
      }"
    >
      <span class="dot"></span>
      <strong>{{ node.name }}</strong>
      <small>{{ node.value }}</small>
    </div>
    <div class="center-core">
      <label>态势总览</label>
      <strong>Pulse Core</strong>
    </div>
  </div>
</template>

<style scoped>
.overview-stage {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 0;
  overflow: hidden;
  border-radius: 20px;
  background:
    radial-gradient(circle at center, rgb(25 111 196 / 26%), transparent 34%),
    linear-gradient(180deg, rgb(5 18 32 / 96%), rgb(6 11 18 / 98%));
}

.grid-overlay,
.rings,
.rings::before,
.rings::after {
  position: absolute;
  inset: 0;
  content: '';
}

.grid-overlay {
  background-image:
    linear-gradient(rgb(89 240 255 / 8%) 1px, transparent 1px),
    linear-gradient(90deg, rgb(89 240 255 / 8%) 1px, transparent 1px);
  background-size: 80px 80px;
  mask-image: radial-gradient(circle at center, black 30%, transparent 85%);
}

.rings::before,
.rings::after {
  border: 1px solid rgb(89 240 255 / 18%);
  border-radius: 50%;
}

.rings-a::before {
  inset: 12% 18%;
}

.rings-a::after {
  inset: 22% 28%;
}

.rings-b::before {
  inset: 30% 38%;
}

.rings-b::after {
  inset: 39% 47%;
}

.center-core {
  position: absolute;
  top: 50%;
  left: 50%;
  display: grid;
  place-items: center;
  width: 180px;
  height: 180px;
  border: 1px solid rgb(89 240 255 / 30%);
  border-radius: 50%;
  background: radial-gradient(circle, rgb(19 65 105 / 80%), rgb(8 19 33 / 92%));
  box-shadow:
    0 0 40px rgb(89 240 255 / 15%),
    inset 0 0 26px rgb(89 240 255 / 12%);
  transform: translate(-50%, -50%);
}

.center-core label {
  color: var(--text-secondary);
  font-size: 14px;
  letter-spacing: 0.16em;
}

.center-core strong {
  font-size: 28px;
}

.node {
  position: absolute;
  display: grid;
  justify-items: center;
  gap: 6px;
  transform: translate(-50%, -50%);
}

.dot {
  width: calc(18px * var(--node-scale));
  height: calc(18px * var(--node-scale));
  border: 2px solid rgb(89 240 255 / 65%);
  border-radius: 50%;
  background: rgb(89 240 255 / 35%);
  box-shadow: 0 0 22px rgb(89 240 255 / 45%);
}

.node strong {
  font-size: 14px;
}

.node small {
  color: var(--text-secondary);
}
</style>
