<script setup lang="ts">
import { computed } from 'vue';
import { useScreenScale } from '../utils/resize';

const { scale } = useScreenScale();

const stageWrapperStyle = computed(() => ({
  width: `${1920 * scale.value}px`,
  height: `${1080 * scale.value}px`,
}));

const shellStyle = computed(() => ({
  transform: `scale(${scale.value})`,
  transformOrigin: 'top left',
}));
</script>

<template>
  <div class="layout-shell">
    <div class="layout-stage-wrapper" :style="stageWrapperStyle">
      <div class="layout-stage" :style="shellStyle">
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
.layout-shell {
  display: grid;
  place-items: center;
  min-height: 100vh;
  width: 100vw;
  min-width: 100vw;
  overflow: hidden;
  background:
    radial-gradient(circle at top, rgb(25 63 110 / 26%), transparent 28%),
    linear-gradient(180deg, #07111f 0%, #02050b 100%);
}

.layout-stage-wrapper {
  position: relative;
  overflow: hidden;
}

.layout-stage {
  position: absolute;
  top: 0;
  left: 0;
  width: 1920px;
  height: 1080px;
}

@media (width <= 768px) {
  .layout-shell {
    place-items: start center;
  }
}
</style>
