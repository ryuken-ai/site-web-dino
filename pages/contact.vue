<template>
  <div>
    <!-- Section Hero -->
    <section class="section bg-medical-gradient text-white">
      <div class="container-custom text-center">
        <div class="fade-in" :class="{ 'active': isVisible.hero }">
          <div class="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-6">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Contactez-nous
          </div>
          
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold mb-6">
            Prenez rendez-vous
          </h1>
          
          <p class="text-xl text-white/90 max-w-3xl mx-auto">
            Notre équipe est à votre disposition pour répondre à vos questions et vous accompagner 
            dans votre démarche de soins ostéopathiques.
          </p>
        </div>
      </div>
    </section>

    <!-- Section principale de contact -->
    <section class="section">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <!-- Informations de contact -->
          <div class="slide-in-left" :class="{ 'active': isVisible.contact }">
            <h2 class="text-3xl font-playfair font-bold text-neutral-800 mb-8">
              Informations pratiques
            </h2>
            
            <!-- Adresse -->
            <div class="card p-6 mb-6">
              <div class="flex items-start space-x-4">
                <div class="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 class="font-semibold text-neutral-800 mb-2">Adresse du cabinet</h3>
                  <p class="text-neutral-600">123 Avenue de la République</p>
                  <p class="text-neutral-600">38000 Grenoble</p>
                  <p class="text-sm text-neutral-500 mt-2">
                    Proche du tramway A et B, arrêt République
                  </p>
                </div>
              </div>
            </div>
            
            <!-- Téléphone -->
            <div class="card p-6 mb-6">
              <div class="flex items-start space-x-4">
                <div class="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg class="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h3 class="font-semibold text-neutral-800 mb-2">Téléphone</h3>
                  <a href="tel:+33476123456" class="text-secondary hover:text-secondary-dark font-medium">
                    04 76 12 34 56
                  </a>
                  <p class="text-sm text-neutral-500 mt-2">
                    Du lundi au vendredi de 8h à 19h
                  </p>
                </div>
              </div>
            </div>
            
            <!-- Email -->
            <div class="card p-6 mb-6">
              <div class="flex items-start space-x-4">
                <div class="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg class="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 class="font-semibold text-neutral-800 mb-2">Email</h3>
                  <a href="mailto:contact@osteopathe-grenoble.fr" class="text-accent hover:text-accent-dark font-medium">
                    contact@osteopathe-grenoble.fr
                  </a>
                  <p class="text-sm text-neutral-500 mt-2">
                    Réponse sous 24h en moyenne
                  </p>
                </div>
              </div>
            </div>
            
            <!-- Horaires -->
            <div class="card p-6">
              <div class="flex items-start space-x-4">
                <div class="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div class="flex-1">
                  <h3 class="font-semibold text-neutral-800 mb-4">Horaires d'ouverture</h3>
                  <div class="space-y-2">
                    <div class="flex justify-between items-center">
                      <span class="text-neutral-600">Lundi - Vendredi</span>
                      <span class="font-medium text-neutral-800">8h00 - 19h00</span>
                    </div>
                    <div class="flex justify-between items-center">
                      <span class="text-neutral-600">Samedi</span>
                      <span class="font-medium text-neutral-800">9h00 - 17h00</span>
                    </div>
                    <div class="flex justify-between items-center">
                      <span class="text-neutral-600">Dimanche</span>
                      <span class="text-neutral-500">Fermé</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Formulaire de contact et rendez-vous -->
          <div class="slide-in-right" :class="{ 'active': isVisible.contact }">
            <h2 class="text-3xl font-playfair font-bold text-neutral-800 mb-8">
              Prendre rendez-vous
            </h2>
            
            <!-- Widget Doctolib -->
            <div class="card p-8 mb-8">
              <div class="text-center mb-6">
                <div class="w-16 h-16 bg-medical-gradient rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 class="text-xl font-playfair font-semibold text-neutral-800 mb-2">
                  Réservation en ligne
                </h3>
                <p class="text-neutral-600 mb-6">
                  Prenez rendez-vous directement en ligne via Doctolib. 
                  Simple, rapide et disponible 24h/24.
                </p>
              </div>
              
              <!-- Bouton Doctolib -->
              <a 
                href="https://www.doctolib.fr" 
                target="_blank" 
                rel="noopener noreferrer"
                class="btn btn-primary w-full justify-center text-lg py-4 hover:scale-105 transition-transform duration-200"
              >
                <svg class="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Prendre rendez-vous sur Doctolib
                <svg class="w-5 h-5 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
              
              <!-- Avantages de la prise de RDV en ligne -->
              <div class="mt-6 space-y-3">
                <div class="flex items-center text-sm text-neutral-600">
                  <svg class="w-4 h-4 text-secondary mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  Disponibilités en temps réel
                </div>
                <div class="flex items-center text-sm text-neutral-600">
                  <svg class="w-4 h-4 text-secondary mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  Confirmation immédiate par SMS
                </div>
                <div class="flex items-center text-sm text-neutral-600">
                  <svg class="w-4 h-4 text-secondary mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  Rappel automatique avant le RDV
                </div>
                <div class="flex items-center text-sm text-neutral-600">
                  <svg class="w-4 h-4 text-secondary mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  Annulation/modification facile
                </div>
              </div>
            </div>
            
            <!-- Formulaire de contact alternatif -->
            <div class="card p-8">
              <h3 class="text-xl font-playfair font-semibold text-neutral-800 mb-6">
                Ou contactez-nous directement
              </h3>
              
              <form @submit.prevent="submitForm" class="space-y-6">
                <!-- Nom et Prénom -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label for="firstName" class="form-label">Prénom *</label>
                    <input 
                      id="firstName"
                      v-model="form.firstName"
                      type="text" 
                      required
                      class="form-input"
                      placeholder="Votre prénom"
                    >
                  </div>
                  <div>
                    <label for="lastName" class="form-label">Nom *</label>
                    <input 
                      id="lastName"
                      v-model="form.lastName"
                      type="text" 
                      required
                      class="form-input"
                      placeholder="Votre nom"
                    >
                  </div>
                </div>
                
                <!-- Email et Téléphone -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label for="email" class="form-label">Email *</label>
                    <input 
                      id="email"
                      v-model="form.email"
                      type="email" 
                      required
                      class="form-input"
                      placeholder="votre@email.com"
                    >
                  </div>
                  <div>
                    <label for="phone" class="form-label">Téléphone</label>
                    <input 
                      id="phone"
                      v-model="form.phone"
                      type="tel" 
                      class="form-input"
                      placeholder="06 12 34 56 78"
                    >
                  </div>
                </div>
                
                <!-- Sujet -->
                <div>
                  <label for="subject" class="form-label">Sujet *</label>
                  <select 
                    id="subject"
                    v-model="form.subject"
                    required
                    class="form-input"
                  >
                    <option value="">Sélectionnez un sujet</option>
                    <option value="rdv">Demande de rendez-vous</option>
                    <option value="info">Demande d'informations</option>
                    <option value="urgence">Consultation d'urgence</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>
                
                <!-- Message -->
                <div>
                  <label for="message" class="form-label">Message *</label>
                  <textarea 
                    id="message"
                    v-model="form.message"
                    required
                    class="form-textarea"
                    placeholder="Décrivez votre demande ou vos symptômes..."
                    rows="5"
                  ></textarea>
                </div>
                
                <!-- Consentement RGPD -->
                <div class="flex items-start space-x-3">
                  <input 
                    id="consent"
                    v-model="form.consent"
                    type="checkbox" 
                    required
                    class="mt-1 w-4 h-4 text-primary border-neutral-300 rounded focus:ring-primary"
                  >
                  <label for="consent" class="text-sm text-neutral-600">
                    J'accepte que mes données personnelles soient utilisées pour traiter ma demande. 
                    <NuxtLink to="/politique-confidentialite" class="text-primary hover:underline">
                      En savoir plus
                    </NuxtLink>
                  </label>
                </div>
                
                <!-- Bouton d'envoi -->
                <button 
                  type="submit" 
                  :disabled="isSubmitting"
                  class="btn btn-primary w-full justify-center"
                  :class="{ 'opacity-50 cursor-not-allowed': isSubmitting }"
                >
                  <svg 
                    v-if="isSubmitting"
                    class="w-4 h-4 mr-2 animate-spin" 
                    fill="none" 
                    viewBox="0 0 24 24"
                  >
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <svg 
                    v-else
                    class="w-4 h-4 mr-2" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                  {{ isSubmitting ? 'Envoi en cours...' : 'Envoyer le message' }}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section Plan d'accès -->
    <section class="section bg-neutral-50">
      <div class="container-custom">
        <div class="text-center mb-12">
          <div class="fade-in" :class="{ 'active': isVisible.map }">
            <h2 class="text-3xl md:text-4xl font-playfair font-bold text-neutral-800 mb-6">
              Plan d'accès
            </h2>
            <p class="text-lg text-neutral-600 max-w-2xl mx-auto">
              Notre cabinet est facilement accessible en transport en commun et dispose 
              de places de parking à proximité.
            </p>
          </div>
        </div>
        
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Carte (placeholder) -->
          <div class="lg:col-span-2 scale-in" :class="{ 'active': isVisible.map }">
            <div class="card p-4 h-96">
              <div class="w-full h-full bg-neutral-200 rounded-lg flex items-center justify-center">
                <div class="text-center">
                  <svg class="w-16 h-16 text-neutral-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <p class="text-neutral-600">Carte interactive</p>
                  <p class="text-sm text-neutral-500">123 Avenue de la République, 38000 Grenoble</p>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Informations d'accès -->
          <div class="slide-in-right" :class="{ 'active': isVisible.map }">
            <div class="space-y-6">
              <!-- Transport en commun -->
              <div class="card p-6">
                <div class="flex items-start space-x-4">
                  <div class="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg class="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                    </svg>
                  </div>
                  <div>
                    <h3 class="font-semibold text-neutral-800 mb-2">Transport en commun</h3>
                    <p class="text-sm text-neutral-600 mb-2">Tramway A et B</p>
                    <p class="text-sm text-neutral-500">Arrêt République (2 min à pied)</p>
                  </div>
                </div>
              </div>
              
              <!-- Parking -->
              <div class="card p-6">
                <div class="flex items-start space-x-4">
                  <div class="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg class="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div>
                    <h3 class="font-semibold text-neutral-800 mb-2">Parking</h3>
                    <p class="text-sm text-neutral-600 mb-2">Places gratuites dans la rue</p>
                    <p class="text-sm text-neutral-500">Parking République (payant)</p>
                  </div>
                </div>
              </div>
              
              <!-- Accessibilité -->
              <div class="card p-6">
                <div class="flex items-start space-x-4">
                  <div class="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 class="font-semibold text-neutral-800 mb-2">Accessibilité</h3>
                    <p class="text-sm text-neutral-600 mb-2">Cabinet accessible PMR</p>
                    <p class="text-sm text-neutral-500">Ascenseur disponible</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
// Configuration SEO pour la page de contact
useSeoMeta({
  title: 'Contact - Ostéopathe Grenoble | Prendre rendez-vous',
  description: 'Contactez notre cabinet d\'ostéopathie à Grenoble. Prise de rendez-vous en ligne sur Doctolib. Adresse, horaires et informations pratiques.',
  keywords: 'contact ostéopathe Grenoble, rendez-vous ostéopathe, cabinet ostéopathie Grenoble, Doctolib',
  ogTitle: 'Contact - Ostéopathe Grenoble',
  ogDescription: 'Contactez notre cabinet d\'ostéopathie à Grenoble. Prise de rendez-vous en ligne.',
})

// État du formulaire
const form = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  consent: false
})

const isSubmitting = ref(false)

// Gestion de la soumission du formulaire
const submitForm = async () => {
  isSubmitting.value = true
  
  try {
    // Simulation d'envoi (à remplacer par votre logique d'envoi)
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Réinitialiser le formulaire
    Object.keys(form).forEach(key => {
      if (typeof form[key as keyof typeof form] === 'boolean') {
        form[key as keyof typeof form] = false
      } else {
        form[key as keyof typeof form] = ''
      }
    })
    
    // Afficher un message de succès (vous pouvez utiliser une notification)
    alert('Votre message a été envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.')
    
  } catch (error) {
    console.error('Erreur lors de l\'envoi:', error)
    alert('Une erreur est survenue lors de l\'envoi. Veuillez réessayer.')
  } finally {
    isSubmitting.value = false
  }
}

// Gestion de la visibilité des sections pour les animations
const isVisible = reactive({
  hero: false,
  contact: false,
  map: false
})

// Intersection Observer pour déclencher les animations
onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = entry.target as HTMLElement
          const section = target.dataset.section
          if (section && isVisible.hasOwnProperty(section)) {
            isVisible[section as keyof typeof isVisible] = true
          }
        }
      })
    },
    { threshold: 0.1 }
  )

  // Observer les sections
  const sections = document.querySelectorAll('[data-section]')
  sections.forEach((section) => observer.observe(section))

  // Déclencher immédiatement l'animation hero
  isVisible.hero = true
  isVisible.contact = true
  isVisible.map = true

  // Nettoyer l'observer
  onUnmounted(() => {
    observer.disconnect()
  })
})
</script>

<style scoped>
/* Styles spécifiques à la page de contact */
/* Les animations sont déjà définies dans main.css */
</style>

