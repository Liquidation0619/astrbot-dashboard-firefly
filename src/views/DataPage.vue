<script setup lang="ts">
import { computed, watch } from "vue";
import { RouterLink, RouterView, useRoute } from "vue-router";
import {
  ChartNoAxesColumnIncreasing,
  Logs,
  MessageSquareText,
  Waypoints,
} from "@lucide/vue";
import { useI18n } from "@/i18n/composables";

const { t } = useI18n();
const route = useRoute();

const tabs = computed(() => [
  {
    value: "statistics",
    label: t("core.navigation.dataTabs.statistics"),
    routeName: "Stats",
    icon: ChartNoAxesColumnIncreasing,
  },
  {
    value: "conversations",
    label: t("core.navigation.dataTabs.conversations"),
    routeName: "Conversation",
    icon: MessageSquareText,
  },
  {
    value: "logs",
    label: t("core.navigation.dataTabs.logs"),
    routeName: "Console",
    icon: Logs,
  },
  {
    value: "trace",
    label: t("core.navigation.dataTabs.trace"),
    routeName: "Trace",
    icon: Waypoints,
  },
]);

const activeTab = computed(() => String(route.meta.dataTab || "statistics"));

// Watch the route metadata directly so leaving this workspace does not save
// the Statistics fallback as the last opened tab.
watch(
  () => route.meta.dataTab,
  (value) => {
    const tab = tabs.value.find((item) => item.value === value);
    if (tab) localStorage.setItem("data_last_tab", tab.routeName);
  },
  { immediate: true },
);
</script>

<template>
  <div class="data-workspace">
    <div class="data-tabs-scroll">
      <nav
        class="data-tabs"
        role="tablist"
        :aria-label="t('core.navigation.data')"
      >
        <RouterLink
          v-for="tab in tabs"
          :key="tab.value"
          v-slot="{ href, navigate }"
          custom
          :to="{ name: tab.routeName }"
        >
          <a
            :href="href"
            class="data-tab"
            :class="{ 'data-tab--active': activeTab === tab.value }"
            role="tab"
            :aria-selected="activeTab === tab.value"
            @click="navigate"
          >
            <component
              :is="tab.icon"
              :size="16"
              :stroke-width="1.8"
              aria-hidden="true"
            />
            <span>{{ tab.label }}</span>
          </a>
        </RouterLink>
      </nav>
    </div>

    <RouterView />
  </div>
</template>

<style scoped>
.data-workspace {
  min-width: 0;
  width: 100%;
}

.data-tabs-scroll {
  width: fit-content;
  max-width: 100%;
  overflow-x: auto;
  margin: 0 0 12px;
  padding: 5px;
  border: 1px solid var(--ff-border);
  border-radius: 999px;
  background: var(--ff-card-translucent);
  box-shadow: var(--ff-shadow-sm);
  scrollbar-width: none;
}

.data-tabs-scroll::-webkit-scrollbar {
  display: none;
}

.data-tabs {
  align-items: center;
  display: inline-flex;
  gap: 3px;
  min-width: max-content;
}

.data-tab {
  align-items: center;
  border-radius: 999px;
  color: var(--ff-text-soft);
  display: inline-flex;
  font-size: 0.8125rem;
  font-weight: 600;
  gap: 6px;
  height: 35px;
  padding: 0 14px;
  text-decoration: none;
  transition: background-color 150ms ease, color 150ms ease;
}

.data-tab:hover {
  background: var(--ff-accent-soft);
  color: var(--ff-accent-strong);
}

.data-tab--active {
  background: linear-gradient(135deg, rgba(var(--v-theme-primary), 0.2), rgba(var(--v-theme-primary), 0.1));
  box-shadow: inset 0 0 0 1px rgba(var(--v-theme-primary), 0.09);
  color: var(--ff-accent-strong);
  font-weight: 650;
}

.data-tab--active:hover {
  background: var(--ff-accent-soft-strong);
  color: var(--ff-accent-strong);
}

@media (max-width: 600px) {
  .data-tabs-scroll {
    margin-bottom: 10px;
    padding: 4px;
  }

  .data-tab {
    height: 33px;
    padding-inline: 11px;
  }
}
</style>
