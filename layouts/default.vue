<template>
  <div class="min-h-screen flex flex-col">
    <!-- Navigation moderne -->
    <nav class="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100 transition-all duration-300">
      <div class="container-custom">
        <div class="flex items-center justify-between h-20">
          <!-- Logo simplifié -->
          <NuxtLink to="/" class="flex items-center space-x-3 group">
            <div class="hidden sm:block">
              <h1 class="font-playfair text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
                Ostéopathe Grenoble
              </h1>
              <p class="text-xs text-gray-500 -mt-1">Cabinet médical</p>
            </div>
            <div class="sm:hidden">
              <h1 class="font-playfair text-xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                Ostéopathe Grenoble
              </h1>
            </div>
          </NuxtLink>

          <!-- Menu desktop moderne -->
          <div class="hidden md:flex items-center space-x-1">
            <NuxtLink 
              to="/" 
              class="nav-link px-4 py-2 rounded-lg text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 font-medium relative group"
            >
              <span class="relative z-10">Accueil</span>
              <div class="absolute inset-0 bg-gradient-to-r from-blue-600 to-green-600 rounded-lg opacity-0 group-hover:opacity-10 transition-opacity duration-200"></div>
            </NuxtLink>
            <NuxtLink 
              to="/services" 
              class="nav-link px-4 py-2 rounded-lg text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 font-medium relative group"
            >
              <span class="relative z-10">Services</span>
              <div class="absolute inset-0 bg-gradient-to-r from-blue-600 to-green-600 rounded-lg opacity-0 group-hover:opacity-10 transition-opacity duration-200"></div>
            </NuxtLink>
            <NuxtLink 
              to="/a-propos" 
              class="nav-link px-4 py-2 rounded-lg text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 font-medium relative group"
            >
              <span class="relative z-10">À propos</span>
              <div class="absolute inset-0 bg-gradient-to-r from-blue-600 to-green-600 rounded-lg opacity-0 group-hover:opacity-10 transition-opacity duration-200"></div>
            </NuxtLink>
            <NuxtLink 
              to="/contact" 
              class="nav-link px-4 py-2 rounded-lg text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 font-medium relative group"
            >
              <span class="relative z-10">Contact</span>
              <div class="absolute inset-0 bg-gradient-to-r from-blue-600 to-green-600 rounded-lg opacity-0 group-hover:opacity-10 transition-opacity duration-200"></div>
            </NuxtLink>
            
            <!-- Bouton de rendez-vous moderne -->
            <a 
              href="https://www.doctolib.fr" 
              target="_blank" 
              rel="noopener noreferrer"
              class="ml-4 px-6 py-3 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center space-x-2"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 002 2v12a2 2 0 002 2z" />
              </svg>
              <span>Rendez-vous</span>
            </a>
          </div>

          <!-- Bouton menu mobile moderne -->
          <button 
            @click="toggleMobileMenu"
            class="md:hidden p-3 rounded-xl hover:bg-gray-100 transition-colors duration-200 relative"
            :class="{ 'bg-gray-100': isMobileMenuOpen }"
          >
            <div class="w-6 h-6 flex flex-col justify-center items-center">
              <span 
                class="block w-6 h-0.5 bg-gray-600 transition-all duration-300"
                :class="{ 'rotate-45 translate-y-1.5': isMobileMenuOpen }"
              ></span>
              <span 
                class="block w-6 h-0.5 bg-gray-600 mt-1 transition-all duration-300"
                :class="{ 'opacity-0': isMobileMenuOpen }"
              ></span>
              <span 
                class="block w-6 h-0.5 bg-gray-600 mt-1 transition-all duration-300"
                :class="{ '-rotate-45 -translate-y-1.5': isMobileMenuOpen }"
              ></span>
            </div>
          </button>
        </div>
      </div>

      <!-- Menu mobile moderne -->
      <div 
        v-if="isMobileMenuOpen" 
        class="md:hidden bg-white/95 backdrop-blur-md border-t border-gray-100 shadow-lg"
      >
        <div class="container-custom py-6">
          <div class="flex flex-col space-y-4">
            <NuxtLink 
              to="/" 
              class="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 font-medium"
              @click="closeMobileMenu"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span>Accueil</span>
            </NuxtLink>
            
            <NuxtLink 
              to="/services" 
              class="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 font-medium"
              @click="closeMobileMenu"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              <span>Services</span>
            </NuxtLink>
            
            <NuxtLink 
              to="/a-propos" 
              class="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 font-medium"
              @click="closeMobileMenu"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span>À propos</span>
            </NuxtLink>
            
            <NuxtLink 
              to="/contact" 
              class="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 font-medium"
              @click="closeMobileMenu"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>Contact</span>
            </NuxtLink>
            
            <!-- Bouton de rendez-vous mobile -->
            <a 
              href="https://www.doctolib.fr" 
              target="_blank" 
              rel="noopener noreferrer"
              class="flex items-center justify-center space-x-3 px-6 py-4 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 mt-4"
              @click="closeMobileMenu"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 002 2v12a2 2 0 002 2z" />
              </svg>
              <span>Prendre rendez-vous</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
    
    <!-- Contenu principal avec espacement pour navbar fixe -->
    <main class="flex-1 pt-20">
      <slot />
    </main>
    
    <!-- Footer moderne -->
    <footer class="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-12">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <!-- Logo et description -->
          <div class="text-center md:text-left">
            <div class="flex items-center justify-center md:justify-start space-x-3 mb-4">
              <div class="w-10 h-10 bg-gradient-to-br from-blue-600 to-green-600 rounded-xl flex items-center justify-center">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 class="font-playfair text-xl font-bold">Ostéopathe Grenoble</h3>
            </div>
            <p class="text-gray-300 max-w-sm">
              Votre bien-être est notre priorité. Cabinet d'ostéopathie moderne au cœur de Grenoble.
            </p>
          </div>
          
          <!-- Liens rapides -->
          <div class="text-center md:text-left">
            <h4 class="text-lg font-semibold mb-4">Liens rapides</h4>
            <div class="space-y-2">
              <NuxtLink to="/" class="block text-gray-300 hover:text-white transition-colors duration-200">Accueil</NuxtLink>
              <NuxtLink to="/services" class="block text-gray-300 hover:text-white transition-colors duration-200">Services</NuxtLink>
              <NuxtLink to="/a-propos" class="block text-gray-300 hover:text-white transition-colors duration-200">À propos</NuxtLink>
              <NuxtLink to="/contact" class="block text-gray-300 hover:text-white transition-colors duration-200">Contact</NuxtLink>
            </div>
          </div>
          
          <!-- Contact -->
          <div class="text-center md:text-left">
            <h4 class="text-lg font-semibold mb-4">Contact</h4>
            <div class="space-y-2 text-gray-300">
              <p>123 Avenue de la République</p>
              <p>38000 Grenoble</p>
              <a href="tel:+33476123456" class="block hover:text-white transition-colors duration-200">04 76 12 34 56</a>
              <a href="mailto:contact@osteopathe-grenoble.fr" class="block hover:text-white transition-colors duration-200">contact@osteopathe-grenoble.fr</a>
            </div>
          </div>
        </div>
        
        <!-- Copyright -->
        <div class="border-t border-gray-700 pt-8 text-center">
          <p class="text-gray-300">&copy; 2024 Cabinet d'Ostéopathie Grenoble. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
// État du menu mobile
const isMobileMenuOpen = ref(false)

// Fonctions pour gérer le menu mobile
const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

// Fermer le menu mobile lors du changement de route
const route = useRoute()
watch(() => route.path, () => {
  closeMobileMenu()
})
</script>

<style scoped>
/* Styles du layout moderne */
.nav-link.router-link-active {
  @apply text-blue-600 bg-blue-50;
}

.nav-link.router-link-active .absolute {
  @apply opacity-10;
}
</style>