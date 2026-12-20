<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import AuthLogin from '../authForms/AuthLogin.vue';
import AuthShell from '@/components/auth/AuthShell.vue';
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'vue-router';
import { useModuleI18n } from '@/i18n/composables';
import { authApi, publicApi, type PublicVersionData } from '@/api/v1';
import { getPluginInstallReturnUrl } from '@/utils/pluginInstallLink.mjs';

const router = useRouter();
const authStore = useAuthStore();
const { tm: t } = useModuleI18n('features/auth');
const authLoginRef = ref<InstanceType<typeof AuthLogin> | null>(null);
const publicVersions = ref<PublicVersionData | null>(null);
const versionDialogVisible = ref(false);
type VersionItem = { key: string; label: string; value: string };
type VersionWarning = { key: string; title: string; message: string };

const logoTitle = computed(() => {
  if (authLoginRef.value?.stage === 'totp' || authLoginRef.value?.stage === 'recovery') {
    return t('logo.totpTitle');
  }
  return t('logo.title');
});

const brandSubtitle = computed(() => {
  if (authLoginRef.value?.stage === 'totp' || authLoginRef.value?.stage === 'recovery') {
    return '';
  }
  return t('logo.subtitle');
});

const formTitle = computed(() => {
  return authLoginRef.value?.stage === 'account' ? t('login') : '';
});

const versionValues = computed(() => {
  const versions = publicVersions.value;
  if (!versions) {
    return { webui: '', runtime: '', code: '' };
  }

  return {
    webui: String(versions.webui_version || '').trim(),
    runtime: String(versions.astrbot_version || '').trim(),
    code: String(versions.astrbot_code_version || '').trim(),
  };
});

const normalizedVersionValues = computed(() => {
  return {
    webui: versionValues.value.webui.replace(/^v/i, ''),
    runtime: versionValues.value.runtime.replace(/^v/i, ''),
    code: versionValues.value.code.replace(/^v/i, ''),
  };
});

const versionWarnings = computed(() => {
  const normalized = normalizedVersionValues.value;
  const warnings: VersionWarning[] = [];

  if (normalized.webui && normalized.runtime && normalized.webui !== normalized.runtime) {
    warnings.push({
      key: 'webui-runtime',
      title: t('versions.webuiMismatchTitle'),
      message: t('versions.webuiMismatchMessage'),
    });
  }
  if (normalized.runtime && normalized.code && normalized.runtime !== normalized.code) {
    warnings.push({
      key: 'runtime-code',
      title: t('versions.runtimeMismatchTitle'),
      message: t('versions.runtimeMismatchMessage'),
    });
  }

  return warnings;
});

const versionItems = computed(() => {
  const { webui, runtime, code } = versionValues.value;
  const normalized = normalizedVersionValues.value;
  const items: VersionItem[] = [];

  if (webui) {
    items.push({
      key: 'webui',
      label: t('versions.webui'),
      value: webui,
    });
  }
  if (runtime) {
    items.push({
      key: 'astrbot',
      label: t('versions.astrbotRuntime'),
      value: runtime,
    });
  }
  if (runtime && code && normalized.runtime !== normalized.code) {
    items.push({
      key: 'astrbot-code',
      label: t('versions.astrbotCode'),
      value: code,
    });
  }

  return items;
});

onMounted(async () => {
  publicApi.versions()
    .then((res) => {
      publicVersions.value = res.data?.data || null;
    })
    .catch((error) => {
      if (import.meta.env.DEV) {
        console.warn('Failed to load public versions:', error);
      }
    });

  if (authStore.has_token()) {
    const onboardingCompleted = await authStore.checkOnboardingCompleted();
    if (onboardingCompleted) {
      router.push('/dashboard/default');
    } else {
      router.push('/welcome');
    }
    return;
  }

  try {
    const setupStatus = await authApi.setupStatus();
    if (
      setupStatus.data?.data?.setup_required &&
      setupStatus.data?.data?.skip_default_password_auth
    ) {
      const redirect = getPluginInstallReturnUrl(router, router.currentRoute.value.query.redirect);
      router.replace({ path: '/auth/setup', query: { redirect } });
    }
  } catch {
    // Keep the normal login flow if setup status is unavailable.
  }
});
</script>

<template>
  <AuthShell
    :brand-title="logoTitle"
    :brand-subtitle="brandSubtitle"
    :title="formTitle"
    :compact="Boolean(formTitle)"
  >
    <AuthLogin ref="authLoginRef" />

    <template #footer>
      <div v-if="versionItems.length" class="login-version-info">
        <span v-for="item in versionItems" :key="item.key" class="login-version-item">
          <span class="login-version-label">{{ item.label }}</span>
          <span class="login-version-value">{{ item.value }}</span>
        </span>
        <v-btn
          v-if="versionWarnings.length"
          class="version-help-btn"
          icon
          variant="text"
          size="x-small"
          :aria-label="t('versions.mismatchTooltip')"
          @click="versionDialogVisible = true"
        >
          <v-icon size="16">mdi-help-circle-outline</v-icon>
          <v-tooltip activator="parent" location="top">
            {{ t('versions.mismatchTooltip') }}
          </v-tooltip>
        </v-btn>
      </div>
    </template>
  </AuthShell>

  <v-dialog v-model="versionDialogVisible" max-width="480">
    <v-card class="version-dialog-card">
      <v-card-title class="version-dialog-title">
        <span class="version-dialog-icon"><v-icon size="19">mdi-alert-circle-outline</v-icon></span>
        <span>{{ t('versions.dialogTitle') }}</span>
      </v-card-title>
      <v-card-text class="version-dialog-content">
        <div
          v-for="warning in versionWarnings"
          :key="warning.key"
          class="version-warning-block"
        >
          <div class="version-warning-title">{{ warning.title }}</div>
          <div class="version-warning-message">{{ warning.message }}</div>
        </div>
      </v-card-text>
      <v-card-actions class="version-dialog-actions">
        <v-btn
          href="https://docs.astrbot.app/faq.html"
          target="_blank"
          rel="noopener noreferrer"
          variant="text"
          prepend-icon="mdi-help-circle-outline"
        >
          {{ t('versions.faq') }}
        </v-btn>
        <v-spacer />
        <v-btn color="primary" variant="tonal" @click="versionDialogVisible = false">
          {{ t('versions.close') }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped>
.login-version-info {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-start;
  gap: 5px 7px;
  color: var(--ff-text-muted);
  font-size: 11px;
  line-height: 1.5;
}

.login-version-item {
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  gap: 5px;
  padding: 3px 8px;
  overflow: hidden;
  border: 1px solid var(--ff-border);
  border-radius: 999px;
  background: rgba(var(--v-theme-primary), 0.045);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.login-version-label {
  color: var(--ff-text-muted);
}

.login-version-value {
  color: var(--ff-text-soft);
  font-family: var(--ff-font-mono);
  font-size: 10.5px;
  font-weight: 600;
}

.version-help-btn {
  color: var(--ff-amber) !important;
  margin-left: -2px;
}

.version-dialog-card {
  overflow: hidden;
  border-radius: 24px !important;
  background: var(--ff-elevated) !important;
}

.version-dialog-title {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 24px 26px 8px !important;
  color: var(--ff-text);
  font-family: var(--ff-font-display);
  font-size: 21px;
  font-weight: 750;
  letter-spacing: -0.02em;
  white-space: normal;
}

.version-dialog-icon {
  display: grid;
  width: 34px;
  height: 34px;
  flex: 0 0 34px;
  place-items: center;
  border-radius: 12px;
  background: var(--ff-amber-soft);
  color: var(--ff-amber);
}

.version-dialog-content {
  padding: 12px 26px 4px !important;
}

.version-warning-block {
  padding: 14px 15px;
  border: 1px solid var(--ff-border);
  border-radius: 15px;
  background: var(--ff-surface-muted);
}

.version-warning-block + .version-warning-block {
  margin-top: 10px;
}

.version-warning-title {
  margin-bottom: 5px;
  color: var(--ff-text);
  font-size: 13.5px;
  font-weight: 700;
}

.version-warning-message {
  color: var(--ff-text-soft);
  font-size: 12.5px;
  line-height: 1.7;
}

.version-dialog-actions {
  padding: 14px 22px 22px !important;
}

@media (max-width: 480px) {
  .login-version-info {
    justify-content: center;
  }

  .version-dialog-title {
    padding-inline: 20px !important;
    font-size: 19px;
  }

  .version-dialog-content {
    padding-inline: 20px !important;
  }
}
</style>
