<template>
  <div class="relative overflow-hidden rounded-2xl bg-white shadow-medical">
    <!-- Container du carrousel -->
    <div 
      class="flex transition-transform duration-500 ease-in-out"
      :style="{ transform: `translateX(-${currentSlide * 100}%)` }"
    >
      <!-- Slide pour chaque service -->
      <div 
        v-for="(service, index) in services" 
        :key="index"
        class="w-full flex-shrink-0 relative"
      >
        <!-- Image de fond avec overlay -->
        <div class="relative h-96 md:h-[500px] overflow-hidden">
          <NuxtImg
            :src="service.image"
            :alt="service.title"
            class="w-full h-full object-cover"
            loading="lazy"
            format="webp"
          />
          <!-- Overlay gradient -->
          <div class="absolute inset-0 bg-gradient-to-r from-neutral-900/70 via-neutral-900/50 to-transparent"></div>
        </div>
        
        <!-- Contenu du slide -->
        <div class="absolute inset-0 flex items-center">
          <div class="container-custom">
            <div class="max-w-2xl text-white">
              <!-- Badge du service -->
              <div class="inline-flex items-center px-4 py-2 bg-primary/90 rounded-full text-sm font-medium mb-4">
                <component :is="service.icon" class="w-4 h-4 mr-2" />
                {{ service.category }}
              </div>
              
              <!-- Titre -->
              <h3 class="text-3xl md:text-4xl lg:text-5xl font-playfair font-bold mb-4 leading-tight">
                {{ service.title }}
              </h3>
              
              <!-- Description -->
              <p class="text-lg md:text-xl text-neutral-200 mb-6 leading-relaxed max-w-xl">
                {{ service.description }}
              </p>
              
              <!-- Liste des bénéfices -->
              <ul class="space-y-2 mb-8">
                <li 
                  v-for="benefit in service.benefits" 
                  :key="benefit"
                  class="flex items-center text-neutral-200"
                >
                  <svg class="w-5 h-5 text-secondary mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  {{ benefit }}
                </li>
              </ul>
              
              <!-- Boutons d'action -->
              <div class="flex flex-col sm:flex-row gap-4">
                <NuxtLink 
                  :to="service.link" 
                  class="btn btn-primary hover:scale-105 transition-transform duration-200"
                >
                  En savoir plus
                  <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                  </svg>
                </NuxtLink>
                
                <a 
                  href="https://www.doctolib.fr" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  class="btn btn-outline border-white text-white hover:bg-white hover:text-neutral-900"
                >
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Rendez-vous
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Indicateurs de navigation -->
    <div class="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
      <button
        v-for="(service, index) in services"
        :key="`indicator-${index}`"
        @click="goToSlide(index)"
        class="w-3 h-3 rounded-full transition-all duration-200"
        :class="[
          currentSlide === index 
            ? 'bg-white scale-110' 
            : 'bg-white/50 hover:bg-white/75'
        ]"
        :aria-label="`Aller au slide ${index + 1}`"
      />
    </div>
    
    <!-- Boutons de navigation -->
    <button
      @click="previousSlide"
      class="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all duration-200 hover:scale-110"
      aria-label="Slide précédent"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
    </button>
    
    <button
      @click="nextSlide"
      class="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all duration-200 hover:scale-110"
      aria-label="Slide suivant"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
      </svg>
    </button>
    
    <!-- Indicateur de progression -->
    <div class="absolute top-0 left-0 w-full h-1 bg-white/20">
      <div 
        class="h-full bg-primary transition-all duration-500 ease-out"
        :style="{ width: `${((currentSlide + 1) / services.length) * 100}%` }"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
// Interface pour les services
interface Service {
  title: string
  description: string
  category: string
  benefits: string[]
  image: string
  link: string
  icon: string
}

// Props
interface Props {
  services: Service[]
  autoplay?: boolean
  autoplayDelay?: number
}

const props = withDefaults(defineProps<Props>(), {
  autoplay: true,
  autoplayDelay: 5000
})

// État du carrousel
const currentSlide = ref(0)
const isPlaying = ref(props.autoplay)
let autoplayInterval: NodeJS.Timeout | null = null

// Navigation du carrousel
const goToSlide = (index: number) => {
  currentSlide.value = index
  resetAutoplay()
}

const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % props.services.length
  resetAutoplay()
}

const previousSlide = () => {
  currentSlide.value = currentSlide.value === 0 
    ? props.services.length - 1 
    : currentSlide.value - 1
  resetAutoplay()
}

// Gestion de l'autoplay
const startAutoplay = () => {
  if (!isPlaying.value) return
  
  autoplayInterval = setInterval(() => {
    nextSlide()
  }, props.autoplayDelay)
}

const stopAutoplay = () => {
  if (autoplayInterval) {
    clearInterval(autoplayInterval)
    autoplayInterval = null
  }
}

const resetAutoplay = () => {
  stopAutoplay()
  if (isPlaying.value) {
    startAutoplay()
  }
}

// Gestion du hover pour pauser l'autoplay
const handleMouseEnter = () => {
  stopAutoplay()
}

const handleMouseLeave = () => {
  if (isPlaying.value) {
    startAutoplay()
  }
}

// Navigation au clavier
const handleKeydown = (event: KeyboardEvent) => {
  switch (event.key) {
    case 'ArrowLeft':
      previousSlide()
      break
    case 'ArrowRight':
      nextSlide()
      break
    case ' ':
      event.preventDefault()
      isPlaying.value = !isPlaying.value
      if (isPlaying.value) {
        startAutoplay()
      } else {
        stopAutoplay()
      }
      break
  }
}

// Lifecycle
onMounted(() => {
  if (props.autoplay) {
    startAutoplay()
  }
  
  // Ajouter les événements clavier
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  stopAutoplay()
  document.removeEventListener('keydown', handleKeydown)
})

// Watchers
watch(() => props.autoplay, (newValue) => {
  isPlaying.value = newValue
  if (newValue) {
    startAutoplay()
  } else {
    stopAutoplay()
  }
})
</script>

<style scoped>
/* Styles spécifiques au carrousel */
.carousel-container {
  /* Styles déjà définis dans main.css */
}

/* Animation pour les boutons de navigation */
button:hover {
  transform: scale(1.05);
}

/* Transition fluide pour les indicateurs */
.transition-all {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}
</style>
