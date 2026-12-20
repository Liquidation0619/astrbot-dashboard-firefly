<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import AuthSetup from '../authForms/AuthSetup.vue';
import AuthShell from '@/components/auth/AuthShell.vue';
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'vue-router';
import { useModuleI18n } from '@/i18n/composables';
import { authApi } from '@/api/v1';
import { getPluginInstallReturnUrl } from '@/utils/pluginInstallLink.mjs';

const router = useRouter();
const ready = ref(false);
const authStore = useAuthStore();
const { tm: t } = useModuleI18n('features/auth');
let active = true;

onBeforeUnmount(() => {
  active = false;
});

onMounted(async () => {
  const hasToken = authStore.has_token();
  const redirect = getPluginInstallReturnUrl(router, router.currentRoute.value.query.redirect);

  try {
    const setupStatus = await authApi.setupStatus();
    if (!active) return;
    if (setupStatus.data.status !== 'ok') throw new Error('Unable to check setup status');
    const setupRequired = !!setupStatus.data?.data?.setup_required;
    const canSkipDefaultPassword = !!setupStatus.data?.data?.skip_default_password_auth;
    if (!setupRequired || (!hasToken && !canSkipDefaultPassword)) {
      router.replace({ path: '/auth/login', query: { redirect } });
    } else {
      ready.value = true;
    }
  } catch {
    if (active) router.replace({ path: '/auth/login', query: { redirect } });
  }
});
</script>

<template>
  <AuthShell
    :brand-title="t('logo.title')"
    :brand-subtitle="t('logo.subtitle')"
    :title="t('setup.title')"
    :subtitle="t('setup.subtitle')"
    compact
  >
    <div v-if="!ready" class="setup-loading" role="status" aria-live="polite">
      <v-progress-circular indeterminate color="primary" size="34" width="3" />
    </div>
    <AuthSetup v-else />
  </AuthShell>
</template>

<style scoped>
.setup-loading {
  display: grid;
  min-height: 168px;
  place-items: center;
}
</style>
