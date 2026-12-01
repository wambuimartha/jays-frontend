import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'

export default createVuetify({
  theme: {
    defaultTheme: 'jays',
    themes: {
      jays: {
        dark: false,
        colors: {
          primary: '#294C40',          // forest
          secondary: '#A85A38',        // terracotta
          background: '#F7F1E7',       // cream
          surface: '#FFFFFF',          // white
          success: '#A8B6A0',          // sage
          warning: '#F7C948',          // sun
          error: '#8A3A1C',            // danger deep
          info: '#3D6355',             // forest tint
          text: '#2D302D',
          muted: '#6B6F69',
          line: '#E4DCCD',
          soft: '#EEF0E8',
          // Custom chip tokens
          warningChipBg: '#F7E3B0',
          warningChipText: '#6B4D00',
          dangerChipBg: '#F2D5C8',
          dangerChipText: '#8A3A1C',
          neutralChipBg: '#E1E1DC',
          neutralChipText: '#555555',
        },
      },
    },
  },
  defaults: {
    VBtn: {
      rounded: 'lg',
      elevation: 0,
    },
    VCard: {
      rounded: 'xl',
      elevation: 0,
    },
    VTextField: {
      variant: 'outlined',
      density: 'comfortable',
      rounded: 'lg',
    },
    VSelect: {
      variant: 'outlined',
      density: 'comfortable',
      rounded: 'lg',
    },
    VTextarea: {
      variant: 'outlined',
      density: 'comfortable',
      rounded: 'lg',
    },
    VChip: {
      rounded: 'pill',
    },
  },
})
