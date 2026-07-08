<script setup lang="ts">
defineProps<{
  title: string;
  subtitle?: string;
  accent?: 'cyan' | 'blue' | 'lime' | 'orange';
}>();
</script>

<template>
  <section class="base-panel" :class="accent ?? 'cyan'">
    <header class="panel-header">
      <div>
        <h3>{{ title }}</h3>
        <p v-if="subtitle">{{ subtitle }}</p>
      </div>
      <span class="panel-mark"></span>
    </header>
    <div class="panel-body">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.base-panel {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--panel-border);
  border-radius: 22px;
  background: var(--panel-bg);
  box-shadow: var(--panel-shadow);
  backdrop-filter: blur(12px);
}

.base-panel::before {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background:
    linear-gradient(120deg, rgb(255 255 255 / 8%), transparent 20%, transparent 70%, rgb(89 240 255 / 5%));
  pointer-events: none;
  content: '';
}

.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 20px 0;
}

.panel-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  letter-spacing: 0.04em;
}

.panel-header p {
  margin: 6px 0 0;
  color: var(--text-muted);
  font-size: 12px;
}

.panel-mark {
  width: 48px;
  height: 6px;
  border-radius: 999px;
  background: linear-gradient(90deg, currentcolor, transparent);
}

.panel-body {
  height: calc(100% - 72px);
  padding: 16px 20px 20px;
}

.cyan {
  color: var(--accent-cyan);
}

.blue {
  color: var(--accent-blue);
}

.lime {
  color: var(--accent-lime);
}

.orange {
  color: var(--accent-orange);
}
</style>
