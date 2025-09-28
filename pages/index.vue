<template>
  <div>
    <!-- Section Hero avec carrousel d'images -->
    <section class="relative overflow-hidden">
      <!-- Carrousel d'images avec transition en opacité -->
      <div class="relative h-screen">
        <!-- Images de bien-être avec transition en fondu croisé très douce -->
        <div 
          class="absolute inset-0 transition-all duration-[4000ms] ease-out z-10"
          :style="{ 
            opacity: currentSlide === 0 ? 1 : 0,
            transform: currentSlide === 0 ? 'scale(1)' : 'scale(1.02)'
          }"
        >
          <div class="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[4000ms] ease-out" 
               style="background-image: url('https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')"></div>
        </div>

        <div 
          class="absolute inset-0 transition-all duration-[4000ms] ease-out z-10"
          :style="{ 
            opacity: currentSlide === 1 ? 1 : 0,
            transform: currentSlide === 1 ? 'scale(1)' : 'scale(1.02)'
          }"
        >
          <div class="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[4000ms] ease-out" 
               style="background-image: url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')"></div>
        </div>

        <div 
          class="absolute inset-0 transition-all duration-[4000ms] ease-out z-10"
          :style="{ 
            opacity: currentSlide === 2 ? 1 : 0,
            transform: currentSlide === 2 ? 'scale(1)' : 'scale(1.02)'
          }"
        >
          <div class="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[4000ms] ease-out" 
               style="background-image: url('https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')"></div>
        </div>

        <!-- Overlay et contenu fixe -->
        <div class="absolute inset-0 bg-gradient-to-br from-blue-600/75 to-green-600/75 z-20"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-20"></div>
        
        <div class="relative h-full flex items-center justify-center z-30">
          <div class="container-custom text-center text-white">
            <div class="animate-fade-in-up">
              <h1 class="font-playfair text-5xl md:text-7xl font-bold mb-6 leading-tight">
                Cabinet d'Ostéopathie
                <span class="block text-3xl md:text-5xl text-green-300 mt-2">Grenoble</span>
              </h1>
              <p class="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90 font-light">
                Votre bien-être est notre priorité. Des soins personnalisés pour retrouver votre équilibre.
              </p>
              <div class="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="https://www.doctolib.fr" 
                  target="_blank" 
                  class="btn bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-4 rounded-xl font-semibold hover:scale-105 transition-all duration-300 shadow-lg font-playfair"
                >
                  <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 002 2v12a2 2 0 002 2z" />
                  </svg>
                  Prendre rendez-vous
                </a>
                <NuxtLink 
                  to="/services" 
                  class="btn border-2 border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-4 rounded-xl font-semibold transition-all duration-300 font-playfair"
                >
                  Découvrir nos services
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>

        <!-- Indicateurs de navigation -->
        <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-40">
          <button
            v-for="(slide, index) in slides"
            :key="index"
            @click="goToSlide(index)"
            class="w-4 h-4 rounded-full transition-all duration-300 hover:scale-110"
            :class="[
              currentSlide === index 
                ? 'bg-white scale-125 shadow-lg' 
                : 'bg-white/60 hover:bg-white/80'
            ]"
          />
        </div>
      </div>
    </section>

    <!-- Section de présentation animée -->
    <section class="section bg-gray-50">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <!-- Contenu textuel -->
          <div class="animate-slide-in-left">
            <div class="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-medium mb-6">
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              Votre bien-être, notre priorité
            </div>
            
            <h2 class="font-playfair text-4xl md:text-5xl font-bold text-gray-800 mb-6 leading-tight">
              Cabinet d'Ostéopathie à 
              <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-600">Grenoble</span>
            </h2>
            
            <p class="text-lg text-gray-600 mb-8 leading-relaxed">
              Bienvenue dans notre cabinet d'ostéopathie situé au cœur de Grenoble. 
              Nous vous accompagnons avec des soins personnalisés et une approche holistique 
              de la santé pour retrouver votre équilibre et votre bien-être.
            </p>
            
            <div class="space-y-4 mb-8">
              <div class="flex items-center space-x-4 animate-fade-in" style="animation-delay: 0.2s;">
                <div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span class="text-gray-700 font-medium">Ostéopathe diplômé D.O. et agréé ARS</span>
              </div>
              
              <div class="flex items-center space-x-4 animate-fade-in" style="animation-delay: 0.4s;">
                <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span class="text-gray-700 font-medium">Consultations pour tous âges (nourrissons, enfants, adultes)</span>
              </div>
              
              <div class="flex items-center space-x-4 animate-fade-in" style="animation-delay: 0.6s;">
                <div class="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span class="text-gray-700 font-medium">Prise de rendez-vous en ligne simple et rapide</span>
              </div>
            </div>
            
            <div class="flex flex-col sm:flex-row gap-4">
              <NuxtLink to="/a-propos" class="btn btn-primary hover:scale-105 transition-transform duration-300">
                Découvrir notre approche
                <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </NuxtLink>
              
              <a 
                href="https://www.doctolib.fr" 
                target="_blank" 
                rel="noopener noreferrer"
                class="btn btn-outline hover:scale-105 transition-transform duration-300"
              >
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 002 2v12a2 2 0 002 2z" />
                </svg>
                Prendre rendez-vous
              </a>
            </div>
          </div>
          
          <!-- Statistiques animées -->
          <div class="animate-slide-in-right">
            <div class="grid grid-cols-2 gap-6">
              <div class="card p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                  </svg>
                </div>
                <div class="text-3xl font-bold text-gray-800 mb-2">500+</div>
                <div class="text-gray-600">Patients satisfaits</div>
              </div>
              
              <div class="card p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                <div class="text-3xl font-bold text-gray-800 mb-2">8+</div>
                <div class="text-gray-600">Années d'expérience</div>
              </div>
              
              <div class="card p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg class="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div class="text-3xl font-bold text-gray-800 mb-2">24h/24</div>
                <div class="text-gray-600">Prise de RDV</div>
                  </div>
              
              <div class="card p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div class="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg class="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <div class="text-3xl font-bold text-gray-800 mb-2">100%</div>
                <div class="text-gray-600">Personnalisé</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section services rapide -->
    <section class="section">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="font-playfair text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Nos <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-600">Services</span>
            </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Une gamme complète de soins ostéopathiques pour tous vos besoins de santé
          </p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div class="card p-8 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group">
            <div class="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">Consultation Adulte</h3>
            <p class="text-gray-600 mb-4">Traitement des troubles musculo-squelettiques et fonctionnels</p>
            <div class="text-2xl font-bold text-blue-600">65€</div>
            </div>
            
          <div class="card p-8 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group">
            <div class="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
          </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">Ostéopathie Pédiatrique</h3>
            <p class="text-gray-600 mb-4">Soins doux et spécialisés pour les enfants et nourrissons</p>
            <div class="text-2xl font-bold text-green-600">60€</div>
      </div>
          
          <div class="card p-8 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group">
            <div class="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">Ostéopathie Crânienne</h3>
            <p class="text-gray-600 mb-4">Traitement des maux de tête, migraines et troubles nerveux</p>
            <div class="text-2xl font-bold text-purple-600">70€</div>
          </div>
        </div>
        
        <div class="text-center mt-12">
          <NuxtLink to="/services" class="btn btn-primary text-lg px-8 py-4 hover:scale-105 transition-transform duration-300">
            Voir tous nos services
            <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Section CTA finale -->
    <section class="section bg-gradient-to-r from-blue-600 to-green-600 text-white">
      <div class="container-custom text-center">
        <h2 class="font-playfair text-4xl md:text-5xl font-bold mb-6">
            Prêt à prendre soin de votre santé ?
          </h2>
        <p class="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Prenez rendez-vous dès maintenant et découvrez les bienfaits de l'ostéopathie 
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://www.doctolib.fr" 
              target="_blank" 
            class="btn bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-4 hover:scale-105 transition-all duration-300 shadow-lg"
            >
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 002 2v12a2 2 0 002 2z" />
              </svg>
            Prendre rendez-vous
            </a>
            <NuxtLink 
              to="/contact" 
            class="btn border-2 border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-4 transition-all duration-300"
            >
              Nous contacter
            </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
// Configuration SEO pour la page d'accueil
useSeoMeta({
  title: 'Ostéopathe Grenoble - Cabinet d\'Ostéopathie | Rendez-vous en ligne',
  description: 'Cabinet d\'ostéopathie à Grenoble. Consultations pour adultes, enfants et nourrissons. Ostéopathe D.O. diplômé. Prise de rendez-vous en ligne sur Doctolib.',
  keywords: 'ostéopathe Grenoble, ostéopathie, mal de dos, consultation ostéopathe, rendez-vous ostéopathe Grenoble',
})

// Données du carrousel
const slides = [
  { id: 1, title: 'Bien-être et relaxation' },
  { id: 2, title: 'Harmonie et sérénité' },
  { id: 3, title: 'Équilibre et santé' }
]

// État du carrousel
const currentSlide = ref(0)
let autoplayInterval: ReturnType<typeof setInterval> | null = null

// Navigation du carrousel
const goToSlide = (index: number) => {
  currentSlide.value = index
  resetAutoplay()
}

const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % slides.length
  resetAutoplay()
}

const previousSlide = () => {
  currentSlide.value = currentSlide.value === 0 ? slides.length - 1 : currentSlide.value - 1
  resetAutoplay()
}

// Autoplay du carrousel
const startAutoplay = () => {
  autoplayInterval = setInterval(() => {
    nextSlide()
  }, 8000) // Augmenté à 8 secondes pour laisser le temps à la transition de 4 secondes
}

const resetAutoplay = () => {
  if (autoplayInterval) {
    clearInterval(autoplayInterval)
  }
  startAutoplay()
}

// Lifecycle
onMounted(() => {
  startAutoplay()
})

  onUnmounted(() => {
  if (autoplayInterval) {
    clearInterval(autoplayInterval)
  }
})
</script>

<style scoped>
/* Animations personnalisées */
@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slide-in-left {
  from {
    opacity: 0;
    transform: translateX(-50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slide-in-right {
  from {
    opacity: 0;
    transform: translateX(50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-up {
  animation: fade-in-up 1s ease-out;
}

.animate-slide-in-left {
  animation: slide-in-left 0.8s ease-out;
}

.animate-slide-in-right {
  animation: slide-in-right 0.8s ease-out;
}

.animate-fade-in {
  animation: fade-in 0.6s ease-out forwards;
  opacity: 0;
}

/* Effet de parallaxe subtil */
.hero-bg {
  background-attachment: fixed;
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
}
</style>