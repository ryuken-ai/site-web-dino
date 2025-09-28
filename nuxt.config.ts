// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  
  // Configuration des modules pour le SEO et le design
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/google-fonts',
    '@vueuse/nuxt',
    '@nuxt/image'
  ],

  // Configuration SEO optimale
  app: {
    head: {
      htmlAttrs: {
        lang: 'fr'
      },
      title: 'Ostéopathe Grenoble - Cabinet d\'Ostéopathie',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Cabinet d\'ostéopathie à Grenoble. Consultations pour adultes, enfants et nourrissons. Prise de rendez-vous en ligne.' },
        { name: 'keywords', content: 'ostéopathe, Grenoble, ostéopathie, mal de dos, consultation, rendez-vous' },
        { name: 'author', content: 'Cabinet d\'Ostéopathie Grenoble' },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'Ostéopathe Grenoble - Cabinet d\'Ostéopathie' },
        { property: 'og:description', content: 'Cabinet d\'ostéopathie à Grenoble. Consultations pour adultes, enfants et nourrissons.' },
        { property: 'og:locale', content: 'fr_FR' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },

  // Configuration Google Fonts pour une typographie médicale chaleureuse
  googleFonts: {
    families: {
      'Inter': [300, 400, 500, 600, 700],
      'Playfair Display': [400, 500, 600, 700]
    },
    display: 'swap'
  },

  // Configuration CSS globale
  // css: [
  //   '~/css/main.css'
  // ],

  // Configuration des images optimisées
  image: {
    quality: 80,
    format: ['webp', 'jpg']
  },

  // Configuration du rendu pour le SEO
  nitro: {
    prerender: {
      routes: ['/sitemap.xml']
    }
  }
})
