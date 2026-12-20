<template>
  <section class="system-status-bar" :aria-label="tm('system.title')">
    <span class="system-title">{{ tm('system.title') }}</span>
    <div v-for="item in systemItems" :key="item.key" class="system-metric" :class="`system-metric--${item.key}`" :title="systemUnavailable ? tm('system.unavailable') : tm('system.scope')">
      <component :is="item.icon" :size="18" aria-hidden="true" />
      <span>{{ tm(`system.${item.key}`) }}</span>
      <strong>{{ systemUnavailable ? '—' : item.value }}</strong>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { Server, Cpu, MemoryStick, HardDrive } from '@lucide/vue';
import type { StatsSystemResources } from '@/api/generated/openapi-v1';
import { useI18n, useModuleI18n } from '@/i18n/composables';

const props = defineProps<{ system?: StatsSystemResources; systemUnavailable?: boolean }>();
const { tm } = useModuleI18n('features/welcome');
const { locale } = useI18n();
const systemItems = computed(() => {
  const system = props.system;
  const seconds = system?.uptime_seconds ?? 0;
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor(seconds % 86400 / 3600);
  const minutes = Math.floor(seconds % 3600 / 60);
  const items = [
    { key: 'uptime', icon: Server, value: !system ? '—' : days > 0
      ? tm('system.daysHours', { days, hours })
      : tm('system.hoursMinutes', { hours, minutes }) },
    { key: 'cpu', icon: Cpu, value: system ? `${system.cpu_percent.toLocaleString(locale.value, { maximumFractionDigits: 1 })}%` : '—' },
  ];
  for (const [key, icon] of [['memory', MemoryStick], ['disk', HardDrive]] as const) {
    const usage = system?.[key];
    const format = new Intl.NumberFormat(locale.value, { maximumFractionDigits: 1 });
    items.push({ key, icon, value: usage
      ? `${format.format(usage.used / 1024 ** 3)} / ${format.format(usage.total / 1024 ** 3)} GiB (${format.format(usage.percent)}%)`
      : '—' });
  }
  return items;
});

</script>

<style scoped>
.system-status-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 16px;
  margin-bottom: 16px;
  padding: 13px 18px;
  border: 1px solid var(--ff-border);
  border-radius: 18px;
  background: var(--ff-card-translucent);
  box-shadow: var(--ff-shadow-card);
  color: var(--ff-text-soft);
  font-size: 12px;
}

.system-title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--ff-text);
  font-size: 12.5px;
  font-weight: 700;
  white-space: nowrap;
}

.system-title::before {
  width: 3px;
  height: 13px;
  border-radius: 3px;
  background: var(--ff-accent);
  content: "";
}

.system-metric {
  display: flex;
  flex: 1 0 auto;
  align-items: center;
  gap: 6px;
  padding-inline-start: 15px;
  border-inline-start: 1px solid var(--ff-border);
  white-space: nowrap;
}

.system-metric svg {
  flex-shrink: 0;
  color: var(--ff-accent-strong);
  opacity: 0.76;
}

.system-metric strong {
  color: var(--ff-text);
  font-weight: 650;
  font-variant-numeric: tabular-nums;
}

.system-metric--cpu { flex: 0.6 0 auto; }

@media (max-width: 700px) {
  .system-status-bar {
    gap: 10px 16px;
    padding: 14px 15px;
    border-radius: 17px;
  }

  .system-title { flex-basis: 100%; }
  .system-metric {
    flex: 1 1 100%;
    padding-inline-start: 0;
    border: 0;
    white-space: normal;
  }
}
</style>
