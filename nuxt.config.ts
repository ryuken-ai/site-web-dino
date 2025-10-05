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
      // Titre optimisé pour Meylan et Grenoble
      title: 'Léna Déshautel - Ostéopathe à Meylan, proche de Grenoble',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        // Description claire et incitative, incluant les deux villes
        { 
          name: 'description', 
          content: 'Cabinet d\'ostéopathie de Léna Déshautel à Meylan. Consultations pour adultes, sportifs et nourrissons. Proche de Grenoble. Prise de rendez-vous en ligne.' 
        },
        // Les keywords sont moins importants pour Google, mais ne font pas de mal
        { 
          name: 'keywords', 
          content: 'ostéopathe meylan, ostéopathe grenoble, ostéopathie, mal de dos, consultation, cabinet ostéopathie, léna déshautel'
        },
        // Personnalisez l'auteur
        { name: 'author', content: 'Léna Déshautel' },
  
        // --- Balises Open Graph (pour le partage sur les réseaux sociaux) ---
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'fr_FR' },
        // Titre cohérent avec le titre principal
        { property: 'og:title', content: 'Léna Déshautel - Ostéopathe à Meylan | Cabinet d\'Ostéopathie' },
        // Description cohérente
        { property: 'og:description', content: 'Cabinet d\'ostéopathie à Meylan, proche de Grenoble. Consultations pour adultes, sportifs et nourrissons.' },
        // IMPORTANT: Ajoutez une URL et une image pour des partages plus attractifs
        // { property: 'og:url', content: 'https://www.votre-site-web.fr' },
        // { property: 'og:image', content: 'https://www.votre-site-web.fr/image-partage-reseaux.jpg' },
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
  css: [
    '~/css/main.css'
  ],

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
