<template>
  <div>
    <!-- Section Hero -->
    <section class="section bg-gradient-to-br from-green-600 to-blue-600 text-white">
      <div class="container-custom text-center">
        <h1 class="font-playfair text-4xl md:text-5xl font-bold mb-6">
          À Propos
        </h1>
        <p class="text-xl mb-8 max-w-2xl mx-auto">
          Découvrez notre approche bienveillante de l'ostéopathie et notre engagement pour votre bien-être
        </p>
      </div>
    </section>

    <!-- Section présentation du praticien -->
    <section class="section">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <!-- Photo et informations -->
          <div class="text-center lg:text-left">
            <div class="relative inline-block">
              <div class="w-80 h-80 bg-gradient-to-br from-blue-100 to-green-100 rounded-full flex items-center justify-center mx-auto lg:mx-0 mb-8">
                <svg class="w-32 h-32 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <!-- Badge certifications -->
              <div class="absolute -bottom-4 left-1/2 transform -translate-x-1/2 lg:left-0 lg:transform-none">
                <div class="bg-white rounded-xl p-4 shadow-lg border">
                  <div class="flex items-center space-x-3">
                    <div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p class="font-semibold text-gray-800">Dr. Marie Dubois</p>
                      <p class="text-sm text-gray-600">Ostéopathe D.O.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Contenu textuel -->
          <div class="mt-8 lg:mt-0">
            <div class="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-medium mb-6">
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              Votre praticienne
            </div>
            
            <h2 class="font-playfair text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              Une approche humaine et professionnelle
            </h2>
            
            <p class="text-lg text-gray-600 mb-6 leading-relaxed">
              Diplômée en ostéopathie depuis plus de 8 ans, je vous accueille dans mon cabinet 
              situé au cœur de Grenoble. Ma passion pour cette discipline m'a menée à me 
              spécialiser dans plusieurs domaines pour vous offrir des soins adaptés à vos besoins.
            </p>
            
            <p class="text-lg text-gray-600 mb-8 leading-relaxed">
              Mon approche se base sur l'écoute, la bienveillance et l'expertise technique. 
              Chaque patient est unique, c'est pourquoi je personnalise chaque traitement 
              en fonction de votre histoire, vos symptômes et vos objectifs de santé.
            </p>
            
            <!-- Spécialisations -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="flex items-center space-x-3">
                <div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span class="text-gray-700">Ostéopathie structurelle</span>
              </div>
              
              <div class="flex items-center space-x-3">
                <div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span class="text-gray-700">Ostéopathie pédiatrique</span>
              </div>
              
              <div class="flex items-center space-x-3">
                <div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span class="text-gray-700">Ostéopathie crânienne</span>
              </div>
              
              <div class="flex items-center space-x-3">
                <div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span class="text-gray-700">Suivi de grossesse</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section formation -->
    <section class="section bg-gray-50">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="font-playfair text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            Formation et certifications
          </h2>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">
            Une formation rigoureuse et une mise à jour continue des connaissances 
            pour vous garantir des soins de qualité.
          </p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Diplôme principal -->
          <div class="card p-8 text-center hover:shadow-xl transition-all duration-300">
            <div class="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg class="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-3">
              Diplôme d'Ostéopathe D.O.
            </h3>
            <p class="text-gray-600 mb-2">École Supérieure d'Ostéopathie</p>
            <p class="text-sm text-gray-500">2016 - Formation de 5 ans</p>
          </div>
          
          <!-- Spécialisation pédiatrique -->
          <div class="card p-8 text-center hover:shadow-xl transition-all duration-300">
            <div class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg class="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-3">
              Spécialisation Pédiatrique
            </h3>
            <p class="text-gray-600 mb-2">Formation post-graduée</p>
            <p class="text-sm text-gray-500">2018 - 200h de formation</p>
          </div>
          
          <!-- Certification ARS -->
          <div class="card p-8 text-center hover:shadow-xl transition-all duration-300">
            <div class="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg class="w-10 h-10 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-3">
              Agréée ARS
            </h3>
            <p class="text-gray-600 mb-2">Agence Régionale de Santé</p>
            <p class="text-sm text-gray-500">N° ADELI : 38xxxxxxxx</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Section philosophie -->
    <section class="section">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <div class="inline-flex items-center px-4 py-2 bg-green-100 text-green-600 rounded-full text-sm font-medium mb-6">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            Ma philosophie
          </div>
          
          <h2 class="font-playfair text-3xl md:text-4xl font-bold text-gray-800 mb-8">
            L'ostéopathie, une approche globale de la santé
          </h2>
          
          <blockquote class="text-xl md:text-2xl text-gray-700 italic leading-relaxed mb-12 border-l-4 border-blue-600 pl-6">
            "Le corps humain est une unité fonctionnelle où tout est interconnecté. 
            Mon rôle est de restaurer l'équilibre et l'harmonie pour permettre 
            au corps de retrouver ses capacités d'auto-guérison."
          </blockquote>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="text-center">
              <div class="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg class="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
                </svg>
              </div>
              <h3 class="text-lg font-bold text-gray-800 mb-3">
                Approche holistique
              </h3>
              <p class="text-gray-600">
                Prise en compte de la globalité de la personne : corps, esprit et environnement.
              </p>
            </div>
            
            <div class="text-center">
              <div class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg class="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 class="text-lg font-bold text-gray-800 mb-3">
                Écoute bienveillante
              </h3>
              <p class="text-gray-600">
                Chaque patient est unique et mérite une attention particulière et personnalisée.
              </p>
            </div>
            
            <div class="text-center">
              <div class="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg class="w-10 h-10 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 class="text-lg font-bold text-gray-800 mb-3">
                Techniques douces
              </h3>
              <p class="text-gray-600">
                Utilisation de techniques manuelles respectueuses et adaptées à chaque patient.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'À propos - Dr. Marie Dubois, Ostéopathe D.O. à Grenoble',
  description: 'Découvrez Dr. Marie Dubois, ostéopathe D.O. diplômée à Grenoble. Formation, spécialisations et approche thérapeutique.',
})
</script>

<style scoped>
/* Styles spécifiques à la page à propos */
</style>