<script setup lang="ts">
defineProps<{
  title: string;
  subtitle: string;
  currentTime: string;
}>();
</script>

<template>
  <header class="screen-header">
    <div class="header-block">
      <p class="eyebrow">WatchDataScreen</p>
      <h1>{{ title }}</h1>
      <span v-if="subtitle">{{ subtitle }}</span>
    </div>
    <div class="header-center">
      <div class="header-line"></div>
      <div class="header-chip">实时监控数据可视化大屏</div>
      <div class="header-line"></div>
    </div>
    <div class="header-time" data-testid="screen-title">
      <label>当前时间</label>
      <strong>{{ currentTime }}</strong>
    </div>
  </header>
</template>

<style scoped>
.screen-header {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 24px;
}

.header-block h1 {
  margin: 4px 0 6px;
  font-size: 42px;
  letter-spacing: 0.08em;
}

.header-block span,
.eyebrow,
.header-time label {
  color: var(--text-secondary);
  font-size: 14px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.eyebrow {
  margin: 0;
}

.header-center {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header-line {
  width: 140px;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgb(104 208 255 / 80%), transparent);
}

.header-chip {
  padding: 10px 18px;
  border: 1px solid rgb(89 240 255 / 28%);
  border-radius: 999px;
  background: rgb(13 38 58 / 85%);
  color: var(--accent-cyan);
  font-size: 13px;
}

.header-time {
  justify-self: end;
  text-align: right;
}

.header-time strong {
  display: block;
  margin-top: 8px;
  font-size: 26px;
  color: var(--text-primary);
}

@media (width <= 1200px) {
  .screen-header {
    grid-template-columns: 1fr;
    justify-items: center;
    text-align: center;
  }

  .header-time {
    justify-self: center;
    text-align: center;
  }
}
</style>
