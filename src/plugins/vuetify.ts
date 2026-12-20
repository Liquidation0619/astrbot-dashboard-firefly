import { createVuetify } from 'vuetify';
import '@/assets/mdi-subset/materialdesignicons-subset.css';
import { PurpleTheme } from '@/theme/LightTheme';
import { PurpleThemeDark } from "@/theme/DarkTheme";

// Components and directives are imported on demand by vite-plugin-vuetify.
// Registering `vuetify/components` wholesale here pulled every component into
// the entry chunk, which is needlessly expensive on small self-hosted servers.
export default createVuetify({
  theme: {
    defaultTheme: 'PurpleTheme',
    themes: {
      PurpleTheme,
      PurpleThemeDark
    }
  },
  defaults: {
    VBtn: {},
    VBtnGroup: {
      rounded: 'control'
    },
    VBtnToggle: {
      rounded: 'control'
    },
    VCard: {
      rounded: 'card'
    },
    VSnackbar: {
      elevation: 6,
      rounded: 'lg'
    },
    VTextField: {
      rounded: 'control'
    },
    VTooltip: {
      // set v-tooltip default location to top
      location: 'top'
    }
  }
});
