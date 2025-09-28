<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
// Configuration SEO globale de base
useHead({
  htmlAttrs: {
    lang: 'fr'
  },
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { name: 'format-detection', content: 'telephone=no' }
  ],
  link: [
    { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
  ]
})

// Configuration des meta tags par défaut
useSeoMeta({
  title: 'Cabinet d\'Ostéopathie Grenoble',
  description: 'Cabinet d\'ostéopathie à Grenoble. Consultations pour adultes, enfants et nourrissons.',
  ogSiteName: 'Cabinet d\'Ostéopathie Grenoble',
  ogType: 'website',
  ogLocale: 'fr_FR'
})
</script>

<style>
/* Les styles sont importés via nuxt.config.ts */
</style>