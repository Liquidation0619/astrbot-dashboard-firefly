<template>
  <v-menu v-bind="$attrs" :close-on-content-click="closeOnContentClick">
    <template v-slot:activator="{ props: activatorProps }">
      <slot name="activator" :props="activatorProps"></slot>
    </template>
    
    <v-card
      class="styled-menu-card"
      :class="{ 'styled-menu-card-borderless': noBorder }"
      elevation="0"
      rounded="lg"
    >
      <v-list density="compact" class="styled-menu-list pa-1">
        <slot></slot>
      </v-list>
    </v-card>
  </v-menu>
</template>

<script setup lang="ts">
defineOptions({
  inheritAttrs: false
})

withDefaults(defineProps<{
  closeOnContentClick?: boolean
  noBorder?: boolean
}>(), {
  closeOnContentClick: true,
  noBorder: false
})
</script>

<style>
.styled-menu-card {
  --astrbot-menu-shadow: var(--ff-shadow-float);
  min-width: 100px;
  width: fit-content;
  overflow: hidden;
  border: 1px solid var(--ff-border) !important;
  border-radius: 18px !important;
  background: var(--ff-elevated) !important;
  box-shadow: var(--astrbot-menu-shadow) !important;
}

.v-overlay.v-menu .v-overlay__content > .styled-menu-card:not(.styled-menu-card-borderless) {
  border: 1px solid var(--ff-border) !important;
  border-radius: 18px !important;
  box-shadow: var(--astrbot-menu-shadow) !important;
}

.styled-menu-card-borderless {
  border: 0 !important;
}

.styled-menu-list {
  background: transparent !important;
}

.styled-menu-list .styled-menu-item {
  /* Avoid stacking Vuetify state overlays on the explicit backgrounds. */
  --v-hover-opacity: 0;
  --v-activated-opacity: 0;
  color: var(--ff-text);
  margin: 1px 0;
  transition: background-color 140ms ease, color 140ms ease;
  border-radius: 11px;
}

.styled-menu-item .v-list-item-title {
  font-size: 14px;
  line-height: 20px;
}

.styled-menu-item .v-list-item__prepend > .v-icon {
  font-size: 18px;
  width: 18px;
  height: 18px;
  opacity: 1;
}

.styled-menu-item .v-list-item__prepend > .v-icon ~ .v-list-item__spacer {
  width: 14px;
}

.styled-menu-item:hover,
.styled-menu-item[aria-haspopup="menu"][aria-expanded="true"] {
  background: var(--ff-accent-soft) !important;
  color: var(--ff-accent-strong) !important;
}

.styled-menu-item-active,
.styled-menu-item.v-list-item--active {
  background: var(--ff-accent-soft) !important;
  color: var(--ff-accent-strong) !important;
  font-weight: 600;
}

.styled-menu-item-active:hover,
.styled-menu-item.v-list-item--active:hover {
  background: var(--ff-accent-soft-strong) !important;
}

.v-theme--PurpleThemeDark .styled-menu-card-borderless {
  border: 0 !important;
}
</style>
