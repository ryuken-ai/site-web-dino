<template>
  <footer class="bg-neutral-800 text-white">
    <!-- Section principale du footer -->
    <div class="container-custom py-16">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        
        <!-- Informations du cabinet -->
        <div class="lg:col-span-2">
          <div class="flex items-center space-x-3 mb-6">
            <div class="w-12 h-12 bg-medical-gradient rounded-full flex items-center justify-center">
              <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <div>
              <h3 class="text-2xl font-playfair font-semibold">Cabinet d'Ostéopathie</h3>
              <p class="text-neutral-300">Grenoble</p>
            </div>
          </div>
          
          <p class="text-neutral-300 mb-6 leading-relaxed max-w-md">
            Votre bien-être est notre priorité. Notre cabinet d'ostéopathie à Grenoble vous accompagne 
            avec des soins personnalisés et une approche holistique de la santé.
          </p>
          
          <!-- Bouton de rendez-vous -->
          <a 
            href="https://www.doctolib.fr" 
            target="_blank" 
            rel="noopener noreferrer"
            class="inline-flex items-center px-6 py-3 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium transition-all duration-200 hover:scale-105"
          >
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Prendre rendez-vous
          </a>
        </div>
        
        <!-- Liens rapides -->
        <div>
          <h4 class="text-lg font-playfair font-semibold mb-6">Liens rapides</h4>
          <ul class="space-y-3">
            <li>
              <NuxtLink to="/" class="footer-link">
                Accueil
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/services" class="footer-link">
                Nos services
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/a-propos" class="footer-link">
                À propos
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/contact" class="footer-link">
                Contact
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/mentions-legales" class="footer-link">
                Mentions légales
              </NuxtLink>
            </li>
          </ul>
        </div>
        
        <!-- Informations de contact -->
        <div>
          <h4 class="text-lg font-playfair font-semibold mb-6">Contact</h4>
          <div class="space-y-4">
            
            <!-- Adresse -->
            <div class="flex items-start space-x-3">
              <svg class="w-5 h-5 text-primary mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <div>
                <p class="text-neutral-300">123 Avenue de la République</p>
                <p class="text-neutral-300">38000 Grenoble</p>
              </div>
            </div>
            
            <!-- Téléphone -->
            <div class="flex items-center space-x-3">
              <svg class="w-5 h-5 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <a href="tel:+33476123456" class="footer-link">
                04 76 12 34 56
              </a>
            </div>
            
            <!-- Email -->
            <div class="flex items-center space-x-3">
              <svg class="w-5 h-5 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <a href="mailto:contact@osteopathe-grenoble.fr" class="footer-link">
                contact@osteopathe-grenoble.fr
              </a>
            </div>
            
            <!-- Horaires -->
            <div class="flex items-start space-x-3 mt-6">
              <svg class="w-5 h-5 text-primary mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <p class="text-sm font-medium text-white mb-2">Horaires d'ouverture</p>
                <div class="text-sm text-neutral-300 space-y-1">
                  <p>Lun - Ven : 8h00 - 19h00</p>
                  <p>Samedi : 9h00 - 17h00</p>
                  <p class="text-neutral-400">Dimanche : Fermé</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Section des réseaux sociaux et certifications -->
    <div class="border-t border-neutral-700">
      <div class="container-custom py-8">
        <div class="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          
          <!-- Réseaux sociaux -->
          <div class="flex items-center space-x-4">
            <p class="text-sm text-neutral-400 mr-2">Suivez-nous :</p>
            <a 
              href="#" 
              class="social-link"
              aria-label="Facebook"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a 
              href="#" 
              class="social-link"
              aria-label="Instagram"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.596-3.205-1.533l1.714-1.714c.39.586.996.933 1.691.933.827 0 1.5-.673 1.5-1.5s-.673-1.5-1.5-1.5c-.695 0-1.301.347-1.691.933L5.244 11.02c.757-.937 1.908-1.533 3.205-1.533 2.275 0 4.122 1.847 4.122 4.122s-1.847 4.122-4.122 4.122z"/>
              </svg>
            </a>
            <a 
              href="#" 
              class="social-link"
              aria-label="LinkedIn"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>
          
          <!-- Certifications et labels -->
          <div class="flex items-center space-x-6 text-sm text-neutral-400">
            <div class="flex items-center space-x-2">
              <svg class="w-4 h-4 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Ostéopathe D.O.</span>
            </div>
            <div class="flex items-center space-x-2">
              <svg class="w-4 h-4 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Agréé ARS</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Copyright -->
    <div class="border-t border-neutral-700 bg-neutral-900">
      <div class="container-custom py-6">
        <div class="flex flex-col md:flex-row items-center justify-between space-y-2 md:space-y-0">
          <p class="text-sm text-neutral-400">
            © {{ currentYear }} Cabinet d'Ostéopathie Grenoble. Tous droits réservés.
          </p>
          <div class="flex items-center space-x-6 text-sm">
            <NuxtLink to="/mentions-legales" class="footer-link">
              Mentions légales
            </NuxtLink>
            <NuxtLink to="/politique-confidentialite" class="footer-link">
              Politique de confidentialité
            </NuxtLink>
            <NuxtLink to="/cookies" class="footer-link">
              Cookies
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
// Année courante pour le copyright
const currentYear = new Date().getFullYear()
</script>

<style scoped>
/* Styles pour les liens du footer */
.footer-link {
  @apply text-neutral-300 hover:text-white transition-colors duration-200 hover:underline;
}

/* Styles pour les liens des réseaux sociaux */
.social-link {
  @apply w-10 h-10 bg-neutral-700 hover:bg-primary text-neutral-300 hover:text-white rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110;
}

/* Animation pour les éléments interactifs */
.social-link:hover {
  transform: translateY(-2px) scale(1.1);
}
</style>
