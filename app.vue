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
  title: 'Léna Déshautel - ostéopathe à Meylan',
  description: 'Cabinet d\'ostéopathie à Meylan. Consultations pour adultes, enfants et nourrissons.',
  ogSiteName: 'Cabinet d\'Ostéopathie Meylan',
  ogType: 'website',
  ogLocale: 'fr_FR'
})
</script>

<style>
/* Les styles sont importés via nuxt.config.ts */
</style>