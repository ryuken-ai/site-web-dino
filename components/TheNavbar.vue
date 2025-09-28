<template>
  <nav class="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-md transition-all duration-300">
    <div class="container-custom">
      <div class="flex items-center justify-between h-16 md:h-20">
        <!-- Logo et nom du cabinet -->
        <NuxtLink to="/" class="flex items-center space-x-3 group">
          <div class="w-10 h-10 md:w-12 md:h-12 bg-medical-gradient rounded-full flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
            <svg class="w-6 h-6 md:w-7 md:h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <!-- Icône médicale stylisée -->
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
     
        </NuxtLink>

        <!-- Menu desktop -->
        <div class="hidden md:flex items-center space-x-8">
          <NuxtLink 
            to="/" 
            class="nav-link"
            :class="{ 'nav-link-active': $route.path === '/' }"
          >
            Accueil
          </NuxtLink>
          <NuxtLink 
            to="/services" 
            class="nav-link"
            :class="{ 'nav-link-active': $route.path === '/services' }"
          >
            Services
          </NuxtLink>
          <NuxtLink 
            to="/a-propos" 
            class="nav-link"
            :class="{ 'nav-link-active': $route.path === '/a-propos' }"
          >
            À propos
          </NuxtLink>
          <NuxtLink 
            to="/contact" 
            class="nav-link"
            :class="{ 'nav-link-active': $route.path === '/contact' }"
          >
            Contact
          </NuxtLink>
          
          <!-- Bouton de rendez-vous -->
          <a 
            href="https://www.doctolib.fr" 
            target="_blank" 
            rel="noopener noreferrer"
            class="btn btn-primary hover:scale-105 transition-transform duration-200"
          >
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Rendez-vous
          </a>
        </div>

        <!-- Bouton menu mobile -->
        <button 
          @click="toggleMobileMenu"
          class="md:hidden p-2 rounded-lg hover:bg-neutral-100 transition-colors duration-200"
          :class="{ 'bg-neutral-100': isMobileMenuOpen }"
          aria-label="Menu de navigation"
        >
          <svg 
            class="w-6 h-6 text-neutral-700 transition-transform duration-200" 
            :class="{ 'rotate-90': isMobileMenuOpen }"
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              v-if="!isMobileMenuOpen"
              stroke-linecap="round" 
              stroke-linejoin="round" 
              stroke-width="2" 
              d="M4 6h16M4 12h16M4 18h16" 
            />
            <path 
              v-else
              stroke-linecap="round" 
              stroke-linejoin="round" 
              stroke-width="2" 
              d="M6 18L18 6M6 6l12 12" 
            />
          </svg>
        </button>
      </div>
    </div>

    <!-- Menu mobile -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div 
        v-if="isMobileMenuOpen" 
        class="md:hidden bg-white border-t border-neutral-200 shadow-lg"
      >
        <div class="container-custom py-4">
          <div class="flex flex-col space-y-4">
            <NuxtLink 
              to="/" 
              class="mobile-nav-link"
              :class="{ 'mobile-nav-link-active': $route.path === '/' }"
              @click="closeMobileMenu"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Accueil
            </NuxtLink>
            
            <NuxtLink 
              to="/services" 
              class="mobile-nav-link"
              :class="{ 'mobile-nav-link-active': $route.path === '/services' }"
              @click="closeMobileMenu"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              Services
            </NuxtLink>
            
            <NuxtLink 
              to="/a-propos" 
              class="mobile-nav-link"
              :class="{ 'mobile-nav-link-active': $route.path === '/a-propos' }"
              @click="closeMobileMenu"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              À propos
            </NuxtLink>
            
            <NuxtLink 
              to="/contact" 
              class="mobile-nav-link"
              :class="{ 'mobile-nav-link-active': $route.path === '/contact' }"
              @click="closeMobileMenu"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Contact
            </NuxtLink>
            
            <!-- Bouton de rendez-vous mobile -->
            <a 
              href="https://www.doctolib.fr" 
              target="_blank" 
              rel="noopener noreferrer"
              class="btn btn-primary w-full justify-center mt-4"
              @click="closeMobileMenu"
            >
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Prendre rendez-vous
            </a>
          </div>
        </div>
      </div>
    </Transition>
  </nav>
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

// Fermer le menu mobile lors du clic en dehors
onMounted(() => {
  const handleClickOutside = (event: Event) => {
    const target = event.target as Element
    if (isMobileMenuOpen.value && !target.closest('nav')) {
      closeMobileMenu()
    }
  }
  
  document.addEventListener('click', handleClickOutside)
  
  onUnmounted(() => {
    document.removeEventListener('click', handleClickOutside)
  })
})

// Gestion du scroll pour effet de navbar
const isScrolled = ref(false)

onMounted(() => {
  const handleScroll = () => {
    isScrolled.value = window.scrollY > 20
  }
  
  window.addEventListener('scroll', handleScroll)
  
  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
  })
})
</script>

<style scoped>
/* Styles pour les liens de navigation desktop */
.nav-link {
  @apply text-neutral-700 hover:text-primary font-medium transition-colors duration-200 relative;
}

.nav-link::after {
  @apply absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-200;
  content: '';
}

.nav-link:hover::after,
.nav-link-active::after {
  @apply w-full;
}

.nav-link-active {
  @apply text-primary;
}

/* Styles pour les liens de navigation mobile */
.mobile-nav-link {
  @apply flex items-center space-x-3 px-4 py-3 rounded-lg text-neutral-700 hover:text-primary hover:bg-neutral-50 font-medium transition-all duration-200;
}

.mobile-nav-link-active {
  @apply text-primary bg-primary/5;
}

/* Animation pour l'icône du menu burger */
.rotate-90 {
  transform: rotate(90deg);
}
</style>
