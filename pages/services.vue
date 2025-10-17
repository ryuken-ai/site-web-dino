<template>
  <div>
    <section class="section bg-gradient-to-br from-blue-600 to-green-600 text-white">
      <div class="container-custom text-center">
        <h1 class="font-playfair text-4xl md:text-5xl font-bold mb-6">
          Nos Services
        </h1>
        <p class="text-xl mb-8 max-w-2xl mx-auto">
          Découvrez notre gamme complète de soins ostéopathiques adaptés à tous les âges
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          <div class="card p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
            <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
              <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">Consultation Adulte</h3>
            <p class="text-gray-600 mb-4">Prise en charge complète des troubles musculo-squelettiques chez l'adulte.</p>
            <div class="text-2xl font-bold text-blue-600 mb-4">60€</div>
            <ul class="text-sm text-gray-600 space-y-2">
              <li>• Bilan ostéopathique complet</li>
              <li>• Traitement personnalisé</li>
              <li>• Conseils préventifs</li>
            </ul>
          </div>

          <div class="card p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
            <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">Ostéopathie Pédiatrique</h3>
            <p class="text-gray-600 mb-4">Soins spécialisés pour les nourrissons, enfants et adolescents.</p>
            <div class="text-2xl font-bold text-green-600 mb-4">60€</div>
            <ul class="text-sm text-gray-600 space-y-2">
              <li>• Techniques douces et sécurisées</li>
              <li>• Troubles du sommeil</li>
              <li>• Troubles de la succion</li>
            </ul>
          </div>

          <div class="card p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
            <div class="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-6">
              <svg class="w-8 h-8 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">Suivi de Grossesse</h3>
            <p class="text-gray-600 mb-4">Accompagnement pendant la grossesse et après l'accouchement.</p>
            <div class="text-2xl font-bold text-pink-600 mb-4">60€</div>
            <ul class="text-sm text-gray-600 space-y-2">
              <li>• Soulagement des douleurs</li>
              <li>• Préparation à l'accouchement</li>
              <li>• Récupération post-partum</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="section bg-gradient-to-r from-blue-600 to-green-600 text-white">
      <div class="container-custom text-center">
        <h2 class="font-playfair text-3xl font-bold mb-6">Prêt à prendre rendez-vous ?</h2>
        <p class="text-xl mb-8">Contactez-nous dès maintenant pour une consultation personnalisée</p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="https://www.doctolib.fr/osteopathe/meylan/lena-deshautel" target="_blank" class="btn bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-4">
            Prendre rendez-vous
          </a>
          <NuxtLink to="/contact" class="btn border-2 border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-4">
            Nous contacter
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
title: 'Services et Tarifs - Ostéopathe Meylan | Léna Déshautel',
  description: 'Découvrez les services et tarifs de votre ostéopathe à Meylan (proche Grenoble) : consultation adulte, pédiatrique (nourrisson), suivi de grossesse. Tarif : 60€.'
})
</script>

<style scoped>
/* Animations au hover */
.card:hover {
  transform: translateY(-8px);
}
</style>