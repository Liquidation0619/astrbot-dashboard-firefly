<script setup lang="ts">
import { computed } from "vue";
import { RouterLink, RouterView, useRoute } from "vue-router";
import { useI18n } from "@/i18n/composables";

const { t } = useI18n();
const route = useRoute();

const tabs = computed(() => [
  {
    value: "installed",
    label: t("core.navigation.extensionTabs.installed"),
    icon: "mdi-puzzle-outline",
    routeName: "Extensions",
  },
  {
    value: "skills",
    label: t("core.navigation.extensionTabs.skills"),
    icon: "mdi-lightning-bolt-outline",
    routeName: "ExtensionSkills",
  },
  {
    value: "mcp",
    label: t("core.navigation.extensionTabs.mcp"),
    icon: "mdi-server-network",
    routeName: "ExtensionMcp",
  },
  {
    value: "components",
    label: t("core.navigation.extensionTabs.components"),
    icon: "mdi-wrench-outline",
    routeName: "ExtensionComponents",
  },
]);

const activeTab = computed(() =>
  String(route.meta.extensionTab || "installed"),
);
</script>

<template>
  <div class="plugin-workspace">
    <div class="plugin-tabs-scroll">
      <nav
        class="plugin-tabs"
        role="tablist"
        :aria-label="t('core.navigation.extension')"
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
            class="plugin-tab"
            :class="{ 'plugin-tab--active': activeTab === tab.value }"
            role="tab"
            :aria-selected="activeTab === tab.value"
            @click="navigate"
          >
            <v-icon :icon="tab.icon" size="16" />
            <span>{{ tab.label }}</span>
          </a>
        </RouterLink>
      </nav>
    </div>

    <RouterView v-slot="{ Component, route: childRoute }">
      <component
        :is="Component"
        :key="String(
          childRoute.meta.pluginView ||
            childRoute.meta.extensionTab ||
            childRoute.name,
        )"
      />
    </RouterView>
  </div>
</template>

<style scoped>
.plugin-workspace {
  min-width: 0;
  width: 100%;
}

.plugin-tabs-scroll {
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

.plugin-tabs-scroll::-webkit-scrollbar {
  display: none;
}

.plugin-tabs {
  align-items: center;
  display: inline-flex;
  gap: 3px;
  min-width: max-content;
}

.plugin-tab {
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

.plugin-tab:hover {
  background: var(--ff-accent-soft);
  color: var(--ff-accent-strong);
}

.plugin-tab--active {
  background: linear-gradient(135deg, rgba(var(--v-theme-primary), 0.2), rgba(var(--v-theme-primary), 0.1));
  box-shadow: inset 0 0 0 1px rgba(var(--v-theme-primary), 0.08);
  color: var(--ff-accent-strong);
  font-weight: 650;
}

.plugin-tab--active:hover {
  background: var(--ff-accent-soft-strong);
  color: var(--ff-accent-strong);
}

@media (max-width: 600px) {
  .plugin-tabs-scroll {
    margin-bottom: 10px;
    padding: 4px;
  }

  .plugin-tab {
    height: 33px;
    padding-inline: 11px;
  }
}
</style>
