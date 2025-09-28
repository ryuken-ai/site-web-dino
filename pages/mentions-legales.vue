<template>
  <div>
    <!-- Section Hero -->
    <section class="section bg-neutral-100">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="text-4xl md:text-5xl font-playfair font-bold text-neutral-800 mb-6">
            Mentions légales
          </h1>
          <p class="text-lg text-neutral-600">
            Informations légales concernant le cabinet d'ostéopathie
          </p>
        </div>
      </div>
    </section>

    <!-- Contenu des mentions légales -->
    <section class="section">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto prose prose-lg">
          
          <!-- Identification du cabinet -->
          <div class="card p-8 mb-8">
            <h2 class="text-2xl font-playfair font-bold text-neutral-800 mb-6">
              Identification du cabinet
            </h2>
            
            <div class="space-y-4">
              <div>
                <h3 class="font-semibold text-neutral-800">Dénomination :</h3>
                <p class="text-neutral-600">Cabinet d'Ostéopathie Grenoble</p>
              </div>
              
              <div>
                <h3 class="font-semibold text-neutral-800">Praticien :</h3>
                <p class="text-neutral-600">Dr. Marie Dubois</p>
              </div>
              
              <div>
                <h3 class="font-semibold text-neutral-800">Adresse :</h3>
                <p class="text-neutral-600">
                  123 Avenue de la République<br>
                  38000 Grenoble<br>
                  France
                </p>
              </div>
              
              <div>
                <h3 class="font-semibold text-neutral-800">Contact :</h3>
                <p class="text-neutral-600">
                  Téléphone : 04 76 12 34 56<br>
                  Email : contact@osteopathe-grenoble.fr
                </p>
              </div>
              
              <div>
                <h3 class="font-semibold text-neutral-800">Numéro ADELI :</h3>
                <p class="text-neutral-600">38xxxxxxxx</p>
              </div>
              
              <div>
                <h3 class="font-semibold text-neutral-800">Diplôme :</h3>
                <p class="text-neutral-600">
                  Diplôme d'Ostéopathe D.O.<br>
                  École Supérieure d'Ostéopathie - 2016
                </p>
              </div>
            </div>
          </div>

          <!-- Hébergement du site -->
          <div class="card p-8 mb-8">
            <h2 class="text-2xl font-playfair font-bold text-neutral-800 mb-6">
              Hébergement du site web
            </h2>
            
            <p class="text-neutral-600">
              Ce site est hébergé par :<br>
              <strong>Vercel Inc.</strong><br>
              340 S Lemon Ave #4133<br>
              Walnut, CA 91789<br>
              États-Unis
            </p>
          </div>

          <!-- Propriété intellectuelle -->
          <div class="card p-8 mb-8">
            <h2 class="text-2xl font-playfair font-bold text-neutral-800 mb-6">
              Propriété intellectuelle
            </h2>
            
            <p class="text-neutral-600 mb-4">
              L'ensemble de ce site relève de la législation française et internationale sur le droit d'auteur et la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques.
            </p>
            
            <p class="text-neutral-600">
              La reproduction de tout ou partie de ce site sur un support électronique quel qu'il soit est formellement interdite sauf autorisation expresse du directeur de la publication.
            </p>
          </div>

          <!-- Responsabilité -->
          <div class="card p-8 mb-8">
            <h2 class="text-2xl font-playfair font-bold text-neutral-800 mb-6">
              Responsabilité
            </h2>
            
            <p class="text-neutral-600 mb-4">
              Les informations contenues sur ce site sont aussi précises que possible et le site est périodiquement remis à jour, mais peut toutefois contenir des inexactitudes, des omissions ou des lacunes.
            </p>
            
            <p class="text-neutral-600 mb-4">
              Si vous constatez une lacune, erreur ou ce qui parait être un dysfonctionnement, merci de bien vouloir le signaler par email à l'adresse contact@osteopathe-grenoble.fr, en décrivant le problème de la manière la plus précise possible.
            </p>
            
            <p class="text-neutral-600">
              Tout contenu téléchargé se fait aux risques et périls de l'utilisateur et sous sa seule responsabilité.
            </p>
          </div>

          <!-- Liens hypertextes -->
          <div class="card p-8 mb-8">
            <h2 class="text-2xl font-playfair font-bold text-neutral-800 mb-6">
              Liens hypertextes
            </h2>
            
            <p class="text-neutral-600 mb-4">
              Les sites internet peuvent offrir des liens vers d'autres sites internet ou d'autres ressources disponibles sur Internet. Le cabinet d'ostéopathie ne dispose d'aucun moyen pour contrôler les sites en connexion avec ses sites internet.
            </p>
            
            <p class="text-neutral-600">
              Le cabinet d'ostéopathie ne répond pas de la disponibilité de tels sites et sources externes, ni ne la garantit. Elle ne peut être tenue pour responsable de tout dommage, de quelque nature que ce soit, résultant du contenu de ces sites ou sources externes.
            </p>
          </div>

          <!-- Droit applicable -->
          <div class="card p-8">
            <h2 class="text-2xl font-playfair font-bold text-neutral-800 mb-6">
              Droit applicable et juridiction compétente
            </h2>
            
            <p class="text-neutral-600 mb-4">
              Tout litige en relation avec l'utilisation du site osteopathe-grenoble.fr est soumis au droit français. Il est fait attribution exclusive de juridiction aux tribunaux compétents de Grenoble.
            </p>
            
            <p class="text-neutral-600">
              <strong>Dernière mise à jour :</strong> {{ currentDate }}
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
// Configuration SEO
useSeoMeta({
  title: 'Mentions légales - Cabinet d\'Ostéopathie Grenoble',
  description: 'Mentions légales du cabinet d\'ostéopathie à Grenoble. Informations légales, propriété intellectuelle et conditions d\'utilisation.',
  robots: 'noindex, follow'
})

// Date actuelle pour la dernière mise à jour
const currentDate = new Date().toLocaleDateString('fr-FR', {
  year: 'numeric',
  month: 'long',
  day: 'numeric'
})
</script>

<style scoped>
/* Styles spécifiques aux mentions légales */
.prose h3 {
  @apply text-base font-semibold text-neutral-800 mb-2;
}

.prose p {
  @apply text-neutral-600 mb-4;
}
</style>

