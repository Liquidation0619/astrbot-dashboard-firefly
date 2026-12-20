<script setup lang="ts">
import { computed } from 'vue';
import { useTheme } from 'vuetify';
import LanguageSwitcher from '@/components/shared/LanguageSwitcher.vue';
import ChatUILogo from '@/components/chat/ChatUILogo.vue';
import { useCustomizerStore } from '@/stores/customizer';
import { useModuleI18n } from '@/i18n/composables';

withDefaults(defineProps<{
  brandTitle: string;
  brandSubtitle?: string;
  title?: string;
  subtitle?: string;
  compact?: boolean;
}>(), {
  brandSubtitle: '',
  title: '',
  subtitle: '',
  compact: false,
});

const customizer = useCustomizerStore();
const theme = useTheme();
const { tm: t } = useModuleI18n('features/auth');

const themeOptions = [
  { mode: 'light' as const, icon: 'mdi-white-balance-sunny', labelKey: 'theme.light' },
  { mode: 'dark' as const, icon: 'mdi-weather-night', labelKey: 'theme.dark' },
  { mode: 'system' as const, icon: 'mdi-sync', labelKey: 'theme.system' },
] as const;

const currentThemeIcon = computed(() => {
  if (customizer.themeMode === 'dark') return 'mdi-weather-night';
  if (customizer.themeMode === 'system') return 'mdi-sync';
  return 'mdi-white-balance-sunny';
});

function setThemeMode(mode: 'light' | 'dark' | 'system') {
  customizer.SET_THEME_MODE(mode);
  theme.global.name.value = customizer.uiTheme;
}
</script>

<template>
  <div class="ff-auth" :class="{ 'ff-auth--compact': compact }">
    <div class="ff-auth__wallpaper" aria-hidden="true"></div>
    <div class="ff-auth__veil" aria-hidden="true"></div>
    <div class="ff-auth__grain" aria-hidden="true"></div>

    <main class="ff-auth__layout">
      <section class="ff-auth__panel" aria-labelledby="ff-auth-title">
        <header class="ff-auth__topbar">
          <div class="ff-auth__brand">
            <span class="ff-auth__mark">
              <ChatUILogo class="ff-auth__mark-icon" />
            </span>
            <span class="ff-auth__brand-copy">
              <strong>AstrBot</strong>
              <span class="ff-auth__edition">Firefly Edition</span>
            </span>
          </div>

          <div class="ff-auth__tools">
            <LanguageSwitcher />
            <v-menu open-on-click location="bottom end" offset="8">
              <template #activator="{ props: menuProps }">
                <v-btn
                  v-bind="menuProps"
                  class="ff-auth__tool-btn"
                  icon
                  variant="text"
                  size="small"
                  :aria-label="t('theme.title')"
                >
                  <v-icon size="18">{{ currentThemeIcon }}</v-icon>
                </v-btn>
              </template>
              <v-card class="ff-auth__theme-menu" min-width="164" rounded="lg" elevation="0">
                <v-list density="compact" class="pa-1">
                  <v-list-item
                    v-for="option in themeOptions"
                    :key="option.mode"
                    class="ff-auth__theme-item"
                    :class="{ 'ff-auth__theme-item--active': customizer.themeMode === option.mode }"
                    rounded="md"
                    @click="setThemeMode(option.mode)"
                  >
                    <template #prepend>
                      <v-icon size="17" class="ff-auth__theme-icon">{{ option.icon }}</v-icon>
                    </template>
                    <v-list-item-title>{{ t(option.labelKey) }}</v-list-item-title>
                  </v-list-item>
                </v-list>
              </v-card>
            </v-menu>
          </div>
        </header>

        <div class="ff-auth__intro">
          <p class="ff-auth__eyebrow">
            <span class="ff-auth__firefly" aria-hidden="true"></span>
            ASTRBOT · ADMIN CONSOLE
          </p>
          <h1 id="ff-auth-title">{{ brandTitle }}</h1>
          <p v-if="brandSubtitle" class="ff-auth__lead">{{ brandSubtitle }}</p>
          <div class="ff-auth__signals" aria-hidden="true">
            <span><i></i>Lightweight</span>
            <span><i></i>Secure</span>
            <span><i></i>Calm</span>
          </div>
        </div>

        <div v-if="title || subtitle" class="ff-auth__form-head">
          <h2 v-if="title">{{ title }}</h2>
          <p v-if="subtitle">{{ subtitle }}</p>
        </div>

        <div class="ff-auth__body">
          <slot />
        </div>

        <footer v-if="$slots.footer" class="ff-auth__footer">
          <slot name="footer" />
        </footer>
      </section>

      <aside class="ff-auth__caption" aria-hidden="true">
        <span class="ff-auth__caption-quote">“</span>
        <p>Lovely firefly!</p>
        <small>FIREFLY VISUAL THEME</small>
      </aside>
    </main>
  </div>
</template>

<style scoped>
.ff-auth {
  position: relative;
  isolation: isolate;
  width: 100%;
  height: 100dvh;
  min-height: 100dvh;
  overflow: hidden;
  background: var(--ff-page);
  color: var(--ff-text);
}

.ff-auth__wallpaper {
  position: absolute;
  inset: 0;
  z-index: -3;
  background-image: url("/wallpapers/firefly-day.avif");
  background-repeat: no-repeat;
  background-position: 64% 34%;
  background-size: cover;
}

.ff-auth__veil {
  position: absolute;
  inset: 0;
  z-index: -2;
  background:
    linear-gradient(
      90deg,
      rgba(238, 244, 241, 0.34) 0%,
      rgba(238, 244, 241, 0.28) 23%,
      rgba(238, 244, 241, 0.18) 37%,
      rgba(238, 244, 241, 0.06) 52%,
      rgba(238, 244, 241, 0) 66%
    ),
    linear-gradient(0deg, rgba(21, 47, 37, 0.14) 0%, transparent 32%);
}

.ff-auth__grain {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background:
    radial-gradient(circle at 10% 100%, rgba(34, 185, 136, 0.11), transparent 36%),
    radial-gradient(circle at 86% 6%, rgba(255, 237, 184, 0.25), transparent 26%);
}

.ff-auth__layout {
  position: relative;
  display: flex;
  width: 100%;
  height: 100%;
  align-items: center;
  justify-content: flex-start;
  padding: clamp(18px, 3.4vh, 36px) clamp(18px, 5.6vw, 96px);
  overflow-y: auto;
  overscroll-behavior: contain;
}

.ff-auth__panel {
  width: min(100%, 500px);
  margin-block: auto;
  padding: clamp(24px, 2.8vw, 36px);
  border: 1px solid rgba(255, 255, 255, 0.68);
  border-radius: 30px;
  background: rgba(252, 254, 253, 0.68);
  box-shadow:
    0 30px 84px rgba(19, 50, 38, 0.26),
    0 3px 10px rgba(19, 50, 38, 0.07),
    inset 0 1px 0 rgba(255, 255, 255, 0.8);
  -webkit-backdrop-filter: blur(22px) saturate(1.32);
  backdrop-filter: blur(22px) saturate(1.32);
  color: var(--ff-text);
}

.ff-auth__topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.ff-auth__brand {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 10px;
}

.ff-auth__mark {
  display: grid;
  width: 38px;
  height: 38px;
  flex: 0 0 38px;
  place-items: center;
  border: 1px solid rgba(var(--v-theme-primary), 0.16);
  border-radius: 13px;
  background: linear-gradient(145deg, rgba(var(--v-theme-primary), 0.17), rgba(var(--v-theme-primary), 0.05));
  color: var(--ff-accent);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.55);
}

.ff-auth__mark-icon {
  width: 21px;
  height: 21px;
  color: var(--ff-accent);
}

.ff-auth__brand-copy {
  display: flex;
  min-width: 0;
  flex-direction: column;
  line-height: 1.15;
}

.ff-auth__brand-copy strong {
  color: var(--ff-text);
  font-family: var(--ff-font-display);
  font-size: 19px;
  font-weight: 800;
  letter-spacing: -0.025em;
}

.ff-auth__edition {
  margin-top: 3px;
  color: var(--ff-accent-strong);
  font-size: 9px;
  font-weight: 750;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.ff-auth__tools {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 1px;
  padding: 3px;
  border: 1px solid rgba(31, 44, 39, 0.07);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.45);
}

.ff-auth__tools :deep(.v-btn) {
  width: 32px;
  height: 32px;
  min-width: 32px;
  margin: 0;
  border-radius: 50%;
  color: var(--ff-text-soft);
}

.ff-auth__tools :deep(.v-btn:hover) {
  background: rgba(var(--v-theme-primary), 0.12);
  color: var(--ff-accent-strong);
}

.ff-auth__tools :deep(.language-switcher--default) {
  transform: none;
  transition: background-color 140ms ease;
}

.ff-auth__intro {
  margin-top: clamp(22px, 4.2vh, 36px);
}

.ff-auth__eyebrow {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--ff-accent-strong);
  font-size: 10px;
  font-weight: 750;
  letter-spacing: 0.14em;
  line-height: 1.4;
}

.ff-auth__firefly {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--ff-amber);
  box-shadow: 0 0 0 4px rgba(230, 173, 69, 0.14);
}

.ff-auth__intro h1 {
  margin: 12px 0 0;
  color: var(--ff-text);
  font-family: var(--ff-font-display);
  font-size: clamp(2.2rem, 3.35vw, 3.15rem);
  font-weight: 760;
  letter-spacing: -0.045em;
  line-height: 1.08;
  overflow-wrap: anywhere;
  text-wrap: balance;
}

.ff-auth__lead {
  margin: 10px 0 0;
  color: var(--ff-text-soft);
  font-size: 14px;
  line-height: 1.7;
}

.ff-auth__signals {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 16px;
}

.ff-auth__signals span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 9px;
  border: 1px solid rgba(var(--v-theme-primary), 0.13);
  border-radius: 999px;
  background: rgba(var(--v-theme-primary), 0.065);
  color: var(--ff-text-soft);
  font-size: 10px;
  font-weight: 650;
  letter-spacing: 0.035em;
}

.ff-auth__signals i {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--ff-accent);
}

.ff-auth__form-head {
  margin-top: clamp(18px, 3.1vh, 26px);
}

.ff-auth__form-head h2 {
  margin: 0;
  color: var(--ff-text);
  font-family: var(--ff-font-display);
  font-size: 20px;
  font-weight: 750;
  letter-spacing: -0.02em;
  line-height: 1.35;
}

.ff-auth__form-head p {
  margin: 4px 0 0;
  color: var(--ff-text-muted);
  font-size: 12.5px;
  line-height: 1.6;
}

.ff-auth__body {
  margin-top: 18px;
}

.ff-auth__footer {
  margin-top: 18px;
  padding-top: 14px;
  border-top: 1px solid var(--ff-border);
}

.ff-auth__caption {
  position: absolute;
  right: clamp(20px, 4vw, 64px);
  bottom: clamp(20px, 4vh, 42px);
  display: flex;
  max-width: 310px;
  flex-direction: column;
  align-items: flex-end;
  padding: 14px 18px 13px;
  border: 1px solid rgba(255, 255, 255, 0.28);
  border-radius: 18px;
  background: rgba(18, 41, 32, 0.5);
  box-shadow: 0 12px 32px rgba(12, 30, 22, 0.18);
  -webkit-backdrop-filter: blur(12px) saturate(1.2);
  backdrop-filter: blur(12px) saturate(1.2);
  color: #fff;
  text-align: right;
}

.ff-auth__caption-quote {
  height: 18px;
  color: #f5d589;
  font-family: Georgia, serif;
  font-size: 36px;
  line-height: 1;
}

.ff-auth__caption p {
  margin: 2px 0 0;
  font-family: var(--ff-font-display);
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.25;
}

.ff-auth__caption small {
  margin-top: 5px;
  color: rgba(255, 255, 255, 0.68);
  font-size: 9px;
  font-weight: 650;
  letter-spacing: 0.16em;
}

/* --------------------------------------------------------------------------
   Form controls living inside the glass panel
   -------------------------------------------------------------------------- */

.ff-auth__body :deep(.login-form),
.ff-auth__body :deep(.setup-form) {
  margin-top: 0 !important;
}

.ff-auth__body :deep(.v-field) {
  border-radius: 14px !important;
  background: rgba(255, 255, 255, 0.56);
  transition: background-color 150ms ease, box-shadow 150ms ease;
}

.ff-auth__body :deep(.v-field--focused) {
  background: rgba(255, 255, 255, 0.88);
  box-shadow: 0 0 0 4px rgba(var(--v-theme-primary), 0.09);
}

.ff-auth__body :deep(.v-field__outline) {
  color: rgba(31, 44, 39, 0.17) !important;
}

.ff-auth__body :deep(.v-field--focused .v-field__outline) {
  color: rgb(var(--v-theme-primary)) !important;
}

.ff-auth__body :deep(.v-field__field) {
  padding-top: 4px;
  padding-bottom: 4px;
}

.ff-auth__body :deep(.v-field__prepend-inner .v-icon),
.ff-auth__body :deep(.v-field__append-inner .v-icon) {
  color: var(--ff-text-muted);
  opacity: 0.88;
}

.ff-auth__body :deep(.v-field--focused .v-field__prepend-inner .v-icon) {
  color: var(--ff-accent);
}

.ff-auth__body :deep(.v-messages) {
  padding-top: 4px;
  color: var(--ff-text-muted);
  font-size: 11.5px;
  line-height: 1.45;
}

.ff-auth__body :deep(.v-input--error .v-messages) {
  color: rgb(var(--v-theme-error));
}

.ff-auth__body :deep(.v-btn.login-btn),
.ff-auth__body :deep(.v-btn.setup-btn) {
  height: 48px;
  margin-top: 20px;
  border-radius: 14px !important;
  background: linear-gradient(135deg, #2cc291 0%, #149b70 100%) !important;
  box-shadow: 0 12px 26px rgba(23, 154, 112, 0.25) !important;
  color: #fff !important;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.02em;
  transition: transform 150ms ease, box-shadow 150ms ease, filter 150ms ease;
}

.ff-auth__body :deep(.v-btn.login-btn:hover),
.ff-auth__body :deep(.v-btn.setup-btn:hover) {
  box-shadow: 0 16px 30px rgba(23, 154, 112, 0.3) !important;
  filter: saturate(1.05);
  transform: translateY(-1px);
}

.ff-auth__body :deep(.v-btn.login-btn.v-btn--disabled),
.ff-auth__body :deep(.v-btn.setup-btn.v-btn--disabled) {
  background: rgba(31, 44, 39, 0.09) !important;
  box-shadow: none !important;
  color: rgba(31, 44, 39, 0.38) !important;
  transform: none;
}

.ff-auth__body :deep(.login-btn-text),
.ff-auth__body :deep(.setup-btn-text) {
  font-size: inherit;
  font-weight: inherit;
}

.ff-auth__body :deep(.error-container) {
  margin-top: 14px !important;
}

.ff-auth__body :deep(.error-container .v-alert) {
  border-radius: 12px !important;
  border-left-width: 3px !important;
  font-size: 12.5px;
}

.ff-auth__body :deep(.account-stage-header) {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 4px;
}

.ff-auth__body :deep(.account-stage-user) {
  color: var(--ff-text);
  font-size: 13px;
  font-weight: 650;
}

.ff-auth__body :deep(.totp-actions) {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 4px;
}

.ff-auth__body :deep(.v-selection-control) {
  flex: unset;
}

.ff-auth__body :deep(.v-checkbox .v-label) {
  color: var(--ff-text-soft);
  font-size: 12px;
  opacity: 1;
}

.ff-auth__body :deep(.setup-hint) {
  display: block;
  margin-top: 8px;
  color: var(--ff-text-muted);
  font-size: 11.5px;
  line-height: 1.55;
}

.ff-auth__body :deep(.mb-6) {
  margin-bottom: 16px !important;
}

.ff-auth__body :deep(.mb-5) {
  margin-bottom: 14px !important;
}

/* Theme menu: glass on the login canvas, still readable in both modes. */
.ff-auth__theme-menu {
  overflow: hidden;
  border: 1px solid var(--ff-border) !important;
  border-radius: 18px !important;
  background: var(--ff-elevated) !important;
  box-shadow: var(--ff-shadow-float) !important;
}

.ff-auth__theme-menu :deep(.v-list) {
  background: transparent;
}

.ff-auth__theme-item {
  border-radius: 11px !important;
  color: var(--ff-text);
  font-size: 13px;
}

.ff-auth__theme-item:hover,
.ff-auth__theme-item--active {
  background: var(--ff-accent-soft) !important;
  color: var(--ff-accent-strong) !important;
}

.ff-auth__theme-icon {
  margin-right: 9px;
  opacity: 0.9;
}

/* Dark mode uses Firefly's starlit d3 wallpaper and smoked glass panel. */
html[data-theme="dark"] .ff-auth__wallpaper {
  background-image: url("/wallpapers/firefly-night.avif");
  background-position: 66% 28%;
}

html[data-theme="dark"] .ff-auth__veil {
  background:
    linear-gradient(
      90deg,
      rgba(10, 19, 15, 0.4) 0%,
      rgba(10, 19, 15, 0.32) 23%,
      rgba(10, 19, 15, 0.2) 37%,
      rgba(10, 19, 15, 0.06) 52%,
      rgba(10, 19, 15, 0) 68%
    ),
    linear-gradient(0deg, rgba(4, 9, 7, 0.3) 0%, transparent 36%);
}

html[data-theme="dark"] .ff-auth__panel {
  border-color: rgba(214, 240, 229, 0.15);
  background: rgba(16, 27, 22, 0.68);
  box-shadow:
    0 32px 90px rgba(0, 0, 0, 0.55),
    0 3px 10px rgba(0, 0, 0, 0.22),
    inset 0 1px 0 rgba(255, 255, 255, 0.07);
}

html[data-theme="dark"] .ff-auth__tools {
  border-color: rgba(226, 243, 235, 0.09);
  background: rgba(255, 255, 255, 0.035);
}

html[data-theme="dark"] .ff-auth__body :deep(.v-field) {
  background: rgba(255, 255, 255, 0.035);
}

html[data-theme="dark"] .ff-auth__body :deep(.v-field--focused) {
  background: rgba(255, 255, 255, 0.065);
}

html[data-theme="dark"] .ff-auth__body :deep(.v-field__outline) {
  color: rgba(223, 242, 233, 0.17) !important;
}

html[data-theme="dark"] .ff-auth__body :deep(.v-field--focused .v-field__outline) {
  color: rgb(var(--v-theme-primary)) !important;
}

html[data-theme="dark"] .ff-auth__body :deep(.v-btn.login-btn),
html[data-theme="dark"] .ff-auth__body :deep(.v-btn.setup-btn) {
  background: linear-gradient(135deg, #4bd2a4 0%, #2db287 100%) !important;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.28) !important;
  color: #062117 !important;
}

html[data-theme="dark"] .ff-auth__body :deep(.v-btn.login-btn.v-btn--disabled),
html[data-theme="dark"] .ff-auth__body :deep(.v-btn.setup-btn.v-btn--disabled) {
  background: rgba(255, 255, 255, 0.07) !important;
  box-shadow: none !important;
  color: rgba(233, 243, 238, 0.35) !important;
}

html[data-theme="dark"] .ff-auth__mark {
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
}

html[data-theme="dark"] .ff-auth__caption {
  border-color: rgba(255, 255, 255, 0.16);
  background: rgba(6, 15, 11, 0.58);
}

@media (max-width: 1050px) {
  .ff-auth__caption {
    display: none;
  }
}

@media (max-width: 720px) {
  .ff-auth {
    overflow-y: auto;
  }

  .ff-auth__wallpaper {
    position: fixed;
    background-image: url("/wallpapers/firefly-mobile.avif");
    background-position: 62% 16%;
  }

  html[data-theme="dark"] .ff-auth__wallpaper {
    background-image: url("/wallpapers/firefly-night.avif");
    background-position: 64% 20%;
  }

  .ff-auth__veil {
    position: fixed;
    background:
      linear-gradient(
        180deg,
        rgba(238, 244, 241, 0.12) 0%,
        rgba(238, 244, 241, 0.2) 46%,
        rgba(238, 244, 241, 0.3) 100%
      );
  }

  html[data-theme="dark"] .ff-auth__veil {
    background:
      linear-gradient(
        180deg,
        rgba(7, 14, 11, 0.16) 0%,
        rgba(7, 14, 11, 0.28) 46%,
        rgba(7, 14, 11, 0.42) 100%
      );
  }

  .ff-auth__grain {
    position: fixed;
  }

  .ff-auth__layout {
    height: auto;
    min-height: 100dvh;
    align-items: flex-start;
    padding: 14px 12px 18px;
    overflow: visible;
  }

  .ff-auth__panel {
    width: 100%;
    margin-top: clamp(72px, 14vh, 128px);
    padding: 24px 22px 22px;
    border-radius: 27px;
    background: rgba(252, 254, 253, 0.74);
    -webkit-backdrop-filter: blur(22px) saturate(1.28);
    backdrop-filter: blur(22px) saturate(1.28);
  }

  html[data-theme="dark"] .ff-auth__panel {
    background: rgba(16, 27, 22, 0.74);
  }

  .ff-auth__intro {
    margin-top: 24px;
  }

  .ff-auth__intro h1 {
    margin-top: 10px;
    font-size: clamp(2rem, 9vw, 2.55rem);
  }

  .ff-auth__signals {
    margin-top: 13px;
  }

  .ff-auth__body {
    margin-top: 16px;
  }
}

@media (max-width: 380px) {
  .ff-auth__panel {
    padding-inline: 18px;
  }

  .ff-auth__signals span:nth-child(3) {
    display: none;
  }
}

@media (max-height: 760px) and (min-width: 900px) {
  .ff-auth__layout {
    padding-block: 12px;
  }

  .ff-auth__panel {
    padding-block: 24px;
  }

  .ff-auth__intro {
    margin-top: 18px;
  }

  .ff-auth__intro h1 {
    font-size: clamp(2rem, 3vw, 2.65rem);
  }

  .ff-auth__signals {
    margin-top: 10px;
  }

  .ff-auth__form-head {
    margin-top: 16px;
  }

  .ff-auth__body {
    margin-top: 13px;
  }
}

@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .ff-auth__panel,
  html[data-theme="dark"] .ff-auth__panel {
    background: rgba(252, 254, 253, 0.95);
  }

  html[data-theme="dark"] .ff-auth__panel {
    background: rgba(20, 32, 27, 0.95);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ff-auth__panel,
  .ff-auth__body :deep(.v-field),
  .ff-auth__body :deep(.v-btn) {
    transition: none !important;
  }
}
</style>
