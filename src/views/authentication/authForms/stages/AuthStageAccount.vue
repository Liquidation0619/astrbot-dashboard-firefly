<script setup lang="ts">
import { ref } from "vue";
import { useModuleI18n } from "@/i18n/composables";

const { tm: t } = useModuleI18n("features/auth");

const props = defineProps<{
  username: string;
  password: string;
  loading: boolean;
}>();

const emit = defineEmits<{
  (e: "update:username", value: string): void;
  (e: "update:password", value: string): void;
  (e: "submit"): void;
}>();

const showPassword = ref(false);

function onSubmit() {
  emit("submit");
}
</script>

<template>
  <form autocomplete="on" @submit.prevent="onSubmit">
    <v-text-field
      :model-value="props.username"
      :label="t('username')"
      name="username"
      autocomplete="username"
      class="mb-6 input-field"
      required
      hide-details="auto"
      variant="outlined"
      prepend-inner-icon="mdi-account"
      :disabled="props.loading"
      @update:model-value="(value: string) => emit('update:username', value)"
    ></v-text-field>

    <v-text-field
      :model-value="props.password"
      :label="t('password')"
      name="password"
      autocomplete="current-password"
      required
      variant="outlined"
      hide-details="auto"
      :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
      :type="showPassword ? 'text' : 'password'"
      @click:append-inner="showPassword = !showPassword"
      class="pwd-input"
      prepend-inner-icon="mdi-lock"
      :disabled="props.loading"
      @update:model-value="(value: string) => emit('update:password', value)"
    ></v-text-field>

    <div class="account-hint">
      <v-icon size="15" aria-hidden="true">mdi-information-outline</v-icon>
      <span>{{ t("defaultHint") }}</span>
    </div>

    <v-btn
      type="submit"
      color="secondary"
      block
      class="login-btn mt-6"
      variant="flat"
      size="large"
      :loading="props.loading"
      :disabled="props.loading || !props.username || !props.password"
    >
      <span class="login-btn-text">{{ t("login") }}</span>
      <v-icon end size="18" aria-hidden="true">mdi-arrow-right</v-icon>
    </v-btn>
  </form>
</template>

<style scoped>
.account-hint {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  margin-top: 10px;
  color: var(--ff-text-muted);
  font-size: 11.5px;
  line-height: 1.55;
}

.account-hint .v-icon {
  flex: 0 0 auto;
  margin-top: 1px;
  color: var(--ff-accent);
  opacity: 0.85;
}
</style>
