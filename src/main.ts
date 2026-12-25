import '@fontsource/nunito/latin-600.css'
import '@fontsource/nunito/latin-700.css'
import '@fontsource/nunito/latin-800.css'
import '@/styles/base.css'

import { createApp } from 'vue'

import App from '@/App.vue'
import { createAppRouter } from '@/router'

createApp(App).use(createAppRouter()).mount('#app')
