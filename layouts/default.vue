<template>
  <div class="min-h-screen flex flex-col">
    <!-- Navigation style centrée avec logo -->
    <nav class="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-neutral-100 transition-all duration-300">
      <div class="container-custom">
        <!-- Desktop: 3 colonnes avec logo centré -->
        <div class="hidden md:grid grid-cols-3 items-center h-20">
          <!-- Groupe gauche -->
          <div class="flex items-center justify-start space-x-6">
            <NuxtLink to="/" class="nav-link px-1 py-2 uppercase tracking-wide text-sm text-neutral-600 hover:text-neutral-900">Accueil</NuxtLink>
            <NuxtLink to="/services" class="nav-link px-1 py-2 uppercase tracking-wide text-sm text-neutral-600 hover:text-neutral-900">Services</NuxtLink>
          </div>
          <!-- Logo centré -->
          <div class="flex items-center justify-center">
            <NuxtLink to="/" class="inline-flex items-center">
              <img src="~/assets/img/logo_sans_texte.png" alt="Logo Léna Déshautel" class="w-20 h-20 rounded-full">
            </NuxtLink>
          </div>
          <!-- Groupe droit -->
          <div class="flex items-center justify-end space-x-6">
            <NuxtLink to="/a-propos" class="nav-link px-1 py-2 uppercase tracking-wide text-sm text-neutral-600 hover:text-neutral-900">À propos</NuxtLink>
            <NuxtLink to="/contact" class="nav-link px-1 py-2 uppercase tracking-wide text-sm text-neutral-600 hover:text-neutral-900">Contact</NuxtLink>
          </div>
        </div>
        
        <!-- Mobile: logo + burger -->
        <div class="md:hidden flex items-center justify-between h-16">
          <NuxtLink to="/" class="inline-flex items-center">
            <span class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-medical-gradient shadow-medical">
              <svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c-2.8 2.1-4.5 4.9-5 8.4-.6 4.1 2.2 7.6 5 9.6 2.8-2 5.6-5.5 5-9.6-.5-3.5-2.2-6.3-5-8.4z"/></svg>
            </span>
          </NuxtLink>
          <button 
            @click="toggleMobileMenu"
            class="p-3 rounded-xl hover:bg-neutral-100 transition-colors duration-200 relative"
            :class="{ 'bg-neutral-100': isMobileMenuOpen }"
          >
            <div class="w-6 h-6 flex flex-col justify-center items-center">
              <span 
                class="block w-6 h-0.5 bg-neutral-600 transition-all duration-300"
                :class="{ 'rotate-45 translate-y-1.5': isMobileMenuOpen }"
              ></span>
              <span 
                class="block w-6 h-0.5 bg-neutral-600 mt-1 transition-all duration-300"
                :class="{ 'opacity-0': isMobileMenuOpen }"
              ></span>
              <span 
                class="block w-6 h-0.5 bg-neutral-600 mt-1 transition-all duration-300"
                :class="{ '-rotate-45 -translate-y-1.5': isMobileMenuOpen }"
              ></span>
            </div>
          </button>
        </div>
      </div>

      <!-- Menu mobile -->
      <div 
        v-if="isMobileMenuOpen" 
        class="md:hidden bg-white/95 backdrop-blur-md border-t border-neutral-100 shadow-lg"
      >
        <div class="container-custom py-6">
          <div class="flex flex-col space-y-4">
            <NuxtLink 
              to="/" 
              class="flex items-center space-x-3 px-4 py-3 rounded-xl text-neutral-700 hover:text-primary hover:bg-secondary-light/40 transition-all duration-200 font-medium uppercase tracking-wide"
              @click="closeMobileMenu"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span>Accueil</span>
            </NuxtLink>
            
            <NuxtLink 
              to="/services" 
              class="flex items-center space-x-3 px-4 py-3 rounded-xl text-neutral-700 hover:text-primary hover:bg-secondary-light/40 transition-all duration-200 font-medium uppercase tracking-wide"
              @click="closeMobileMenu"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              <span>Services</span>
            </NuxtLink>
            
            <NuxtLink 
              to="/a-propos" 
              class="flex items-center space-x-3 px-4 py-3 rounded-xl text-neutral-700 hover:text-primary hover:bg-secondary-light/40 transition-all duration-200 font-medium uppercase tracking-wide"
              @click="closeMobileMenu"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span>À propos</span>
            </NuxtLink>
            
            <NuxtLink 
              to="/contact" 
              class="flex items-center space-x-3 px-4 py-3 rounded-xl text-neutral-700 hover:text-primary hover:bg-secondary-light/40 transition-all duration-200 font-medium uppercase tracking-wide"
              @click="closeMobileMenu"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>Contact</span>
            </NuxtLink>
          </div>
        </div>
      </div>
    </nav>
    
    <!-- Contenu principal avec espacement pour navbar fixe -->
    <main class="flex-1 pt-20">
      <slot />
    </main>
    
    <!-- Footer moderne -->
    <footer class="bg-gradient-to-r from-neutral-800 to-neutral-900 text-white py-12">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <!-- Logo et description -->
          <div class="text-center md:text-left">
            <div class="flex items-center justify-center md:justify-start space-x-3 mb-4">
              <div class="w-10 h-10 bg-medical-gradient rounded-xl flex items-center justify-center">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 class="font-playfair text-xl font-bold">Ostéopathe Meylan</h3>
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
              <p>25 Chemin de Chaumetière</p>
              <p>38240 Meylan</p>
              <a href="tel:+33617456807" class="block hover:text-white transition-colors duration-200">06 17 45 68 07</a>
              <a href="mailto:deshautel.osteo@gmail.com" class="block hover:text-white transition-colors duration-200">deshautel.osteo@gmail.com</a>
            </div>
          </div>
        </div>
        
        <!-- Copyright -->
        <div class="border-t border-neutral-700 pt-8 text-center">
          <p class="text-neutral-300">&copy; {{ currentYear }} Cabinet d'Ostéopathie Meylan. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
// État du menu mobile
const isMobileMenuOpen = ref(false)

const currentYear = new Date().getFullYear()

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
/* Styles d'état actif avec soulignement discret */
.nav-link {
  position: relative;
}
.nav-link.router-link-active {
  color: var(--color-primary);
}
.nav-link.router-link-active::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -6px;
  height: 2px;
  background: var(--color-primary);
}
</style>