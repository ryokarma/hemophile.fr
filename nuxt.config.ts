// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', 'nuxt-gtag'],
  gtag: {
    id: 'G-XXXXXXXXXX'
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'fr'
      }
    }
  },
  css: ['~/assets/css/tailwind.css'],
})
