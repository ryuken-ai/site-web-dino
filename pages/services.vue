<template>
  <div>
    <!-- Section Hero -->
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

    <!-- Section des services -->
    <section class="section">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          <!-- Service 1 -->
          <div class="card p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
            <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
              <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">Consultation Adulte</h3>
            <p class="text-gray-600 mb-4">Prise en charge complète des troubles musculo-squelettiques chez l'adulte.</p>
            <div class="text-2xl font-bold text-blue-600 mb-4">65€</div>
            <ul class="text-sm text-gray-600 space-y-2">
              <li>• Bilan ostéopathique complet</li>
              <li>• Traitement personnalisé</li>
              <li>• Conseils préventifs</li>
            </ul>
          </div>

          <!-- Service 2 -->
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
              <li>• Traitement des coliques</li>
              <li>• Troubles du sommeil</li>
            </ul>
          </div>

          <!-- Service 3 -->
          <div class="card p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
            <div class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
              <svg class="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">Ostéopathie Crânienne</h3>
            <p class="text-gray-600 mb-4">Approche spécialisée pour traiter les maux de tête et migraines.</p>
            <div class="text-2xl font-bold text-purple-600 mb-4">70€</div>
            <ul class="text-sm text-gray-600 space-y-2">
              <li>• Traitement des migraines</li>
              <li>• Réduction du stress</li>
              <li>• Amélioration du sommeil</li>
            </ul>
          </div>

          <!-- Service 4 -->
          <div class="card p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
            <div class="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-6">
              <svg class="w-8 h-8 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">Suivi de Grossesse</h3>
            <p class="text-gray-600 mb-4">Accompagnement pendant la grossesse et après l'accouchement.</p>
            <div class="text-2xl font-bold text-pink-600 mb-4">65€</div>
            <ul class="text-sm text-gray-600 space-y-2">
              <li>• Soulagement des douleurs</li>
              <li>• Préparation à l'accouchement</li>
              <li>• Récupération post-partum</li>
            </ul>
          </div>

          <!-- Service 5 -->
          <div class="card p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
            <div class="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6">
              <svg class="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">Ostéopathie du Sport</h3>
            <p class="text-gray-600 mb-4">Prévention et traitement des blessures sportives.</p>
            <div class="text-2xl font-bold text-orange-600 mb-4">70€</div>
            <ul class="text-sm text-gray-600 space-y-2">
              <li>• Prévention des blessures</li>
              <li>• Récupération optimisée</li>
              <li>• Amélioration des performances</li>
            </ul>
          </div>

          <!-- Service 6 -->
          <div class="card p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
            <div class="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-6">
              <svg class="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">Bilan Postural</h3>
            <p class="text-gray-600 mb-4">Analyse complète de la posture et correction des déséquilibres.</p>
            <div class="text-2xl font-bold text-indigo-600 mb-4">75€</div>
            <ul class="text-sm text-gray-600 space-y-2">
              <li>• Analyse posturale complète</li>
              <li>• Correction des déséquilibres</li>
              <li>• Programme d'exercices</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Section CTA -->
    <section class="section bg-gradient-to-r from-blue-600 to-green-600 text-white">
      <div class="container-custom text-center">
        <h2 class="font-playfair text-3xl font-bold mb-6">Prêt à prendre rendez-vous ?</h2>
        <p class="text-xl mb-8">Contactez-nous dès maintenant pour une consultation personnalisée</p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="https://www.doctolib.fr" 
            target="_blank" 
            class="btn bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-4"
          >
            Prendre rendez-vous
          </a>
          <NuxtLink 
            to="/contact" 
            class="btn border-2 border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-4"
          >
            Nous contacter
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Services - Ostéopathe Grenoble',
  description: 'Découvrez nos services d\'ostéopathie à Grenoble : consultations adultes, pédiatriques, troubles musculo-squelettiques.',
})
</script>

<style scoped>
/* Animations au hover */
.card:hover {
  transform: translateY(-8px);
}
</style>