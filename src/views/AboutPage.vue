<template>
    <div class="about-page">
        <div class="about-stage">
            <div class="about-card">
                <h1 class="font-weight-bold">{{ tm('hero.title') }}</h1>
                <p class="text-subtitle-1" style="color: var(--v-theme-secondaryText);">{{ tm('hero.subtitle') }}</p>
                <div style="margin-top: 20px; display: flex; justify-content: center;">
                    <v-btn @click="open('https://github.com/AstrBotDevs/AstrBot')" color="primary" variant="tonal" size="small"
                        prepend-icon="mdi-star">
                        {{ tm('hero.starButton') }}
                    </v-btn>
                    <v-btn class="ml-4" @click="open('https://github.com/AstrBotDevs/AstrBot/issues')" color="secondary" size="small"
                        variant="tonal" prepend-icon="mdi-comment-question">
                        {{ tm('hero.issueButton') }}
                    </v-btn>
                </div>
            </div>
        </div>
    </div>

</template>

<script>
import { useCustomizerStore } from "@/stores/customizer";
import { useModuleI18n } from '@/i18n/composables';

export default {
    name: 'AboutPage',
    setup() {
        const { tm } = useModuleI18n('features/about');
        return { tm };
    },
    methods: {
        useCustomizerStore,
        open(url) {
            window.open(url, '_blank');
        }
    }
}
</script>

<style scoped>
.about-page {
  display: flex;
  flex-direction: column;
  min-height: 100%;
  padding: 18px 4px;
}

.about-stage {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  min-height: 420px;
}

.about-card {
  width: min(100%, 620px);
  padding: 42px 30px;
  border: 1px solid var(--ff-glass-border);
  border-radius: 28px;
  background: var(--ff-glass);
  box-shadow: var(--ff-shadow-float), var(--ff-glass-highlight);
  text-align: center;
  -webkit-backdrop-filter: var(--ff-glass-filter);
  backdrop-filter: var(--ff-glass-filter);
}

.about-card h1 {
  color: var(--ff-text);
  font-family: var(--ff-font-display);
  font-weight: 760;
  letter-spacing: -0.035em;
}

.about-card .text-subtitle-1 {
  color: var(--ff-text-soft) !important;
}
</style>
