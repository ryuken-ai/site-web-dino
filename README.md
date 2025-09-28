# Site Web Ostéopathe Grenoble

Un site web moderne et professionnel pour un cabinet d'ostéopathie à Grenoble, développé avec Nuxt.js 4.

## 🌟 Fonctionnalités

### ✨ Design et UX
- **Design médical chaleureux** avec palette de couleurs professionnelle
- **Interface moderne et responsive** adaptée à tous les écrans
- **Animations fluides** et interactions engageantes
- **Typographie élégante** avec Google Fonts (Inter + Playfair Display)
- **Composants UI réutilisables** avec Tailwind CSS

### 🎯 Pages principales
- **Accueil** avec carrousel animé des services
- **Services** avec détails des consultations et tarifs
- **À propos** avec présentation du praticien et du cabinet
- **Contact** avec intégration Doctolib et formulaire
- **Mentions légales** conformes RGPD

### 🚀 Optimisations SEO
- **Meta tags optimisés** pour chaque page
- **Structured Data** (JSON-LD) pour les moteurs de recherche
- **Sitemap XML** généré automatiquement
- **Robots.txt** configuré
- **Images optimisées** avec Nuxt Image
- **Performance élevée** avec Nuxt 4

### 📱 Fonctionnalités avancées
- **Navigation responsive** avec menu mobile
- **Carrousel interactif** pour présenter les services
- **Formulaire de contact** avec validation
- **Intégration Doctolib** pour la prise de rendez-vous
- **Animations au scroll** avec Intersection Observer
- **Accessibilité** optimisée (ARIA, navigation clavier)

## 🛠 Technologies utilisées

- **Nuxt.js 4** - Framework Vue.js full-stack
- **Vue 3** - Framework JavaScript réactif
- **TypeScript** - Typage statique
- **Tailwind CSS** - Framework CSS utilitaire
- **Nuxt Image** - Optimisation d'images
- **Google Fonts** - Typographie web
- **VueUse** - Utilitaires Vue.js

## 📦 Installation

1. **Cloner le projet**
```bash
git clone <repository-url>
cd osteopathe-grenoble
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Lancer le serveur de développement**
```bash
npm run dev
```

4. **Accéder au site**
Ouvrir [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 🏗 Structure du projet

```
osteopathe-grenoble/
├── assets/
│   └── css/
│       └── main.css          # Styles globaux et variables CSS
├── components/
│   ├── ui/
│   │   └── ServiceCarousel.vue # Carrousel des services
│   ├── TheNavbar.vue         # Navigation principale
│   └── TheFooter.vue         # Pied de page
├── layouts/
│   └── default.vue           # Layout principal
├── pages/
│   ├── index.vue             # Page d'accueil
│   ├── services.vue          # Page des services
│   ├── a-propos.vue          # Page à propos
│   ├── contact.vue           # Page de contact
│   └── mentions-legales.vue  # Mentions légales
├── public/
│   ├── images/               # Images du site
│   └── robots.txt            # Configuration robots
├── server/
│   └── routes/
│       └── sitemap.xml.ts    # Génération du sitemap
├── nuxt.config.ts            # Configuration Nuxt
├── tailwind.config.js        # Configuration Tailwind
└── app.vue                   # App principale
```

## 🎨 Personnalisation

### Couleurs
Les couleurs sont définies dans `assets/css/main.css` et `tailwind.config.js` :
- **Primaire** : Bleu médical (#2563eb)
- **Secondaire** : Vert apaisant (#059669)
- **Accent** : Orange chaleureux (#f59e0b)

### Contenu
Pour personnaliser le contenu :
1. Modifier les textes dans les pages Vue
2. Remplacer les images dans `public/images/`
3. Ajuster les informations de contact dans les composants

### SEO
Les meta tags sont configurés dans :
- `nuxt.config.ts` pour les paramètres globaux
- Chaque page avec `useSeoMeta()`
- `app.vue` pour les structured data

## 📈 Performance

Le site est optimisé pour :
- **Core Web Vitals** excellents
- **Lighthouse Score** > 95
- **Images optimisées** (WebP, lazy loading)
- **CSS et JS minifiés**
- **Rendu côté serveur** (SSR)

## 🚀 Déploiement

### Vercel (recommandé)
```bash
npm run build
npx vercel --prod
```

### Netlify
```bash
npm run generate
# Déployer le dossier .output/public
```

### Serveur traditionnel
```bash
npm run build
npm run preview
```

## 📞 Intégration Doctolib

Le site inclut des liens vers Doctolib pour la prise de rendez-vous :
- Boutons dans la navigation
- Widget dans la page contact
- Liens dans le carrousel des services

Pour personnaliser, remplacer `https://www.doctolib.fr` par votre URL Doctolib.

## 🔧 Configuration avancée

### Variables d'environnement
Créer un fichier `.env` :
```env
NUXT_PUBLIC_SITE_URL=https://votre-domaine.fr
NUXT_PUBLIC_DOCTOLIB_URL=https://www.doctolib.fr/votre-profil
```

### Analytics
Ajouter Google Analytics dans `nuxt.config.ts` :
```typescript
modules: [
  '@nuxtjs/google-analytics'
],
googleAnalytics: {
  id: 'GA_MEASUREMENT_ID'
}
```

## 📝 Maintenance

### Mise à jour du contenu
- Modifier les textes directement dans les fichiers Vue
- Ajouter de nouvelles images dans `public/images/`
- Mettre à jour les horaires et tarifs dans les pages concernées

### Sauvegardes
- Code source : Git repository
- Images : Sauvegarder le dossier `public/images/`
- Configuration : Fichiers `nuxt.config.ts` et `tailwind.config.js`

## 🆘 Support

Pour toute question ou problème :
1. Vérifier la documentation Nuxt.js
2. Consulter les issues GitHub du projet
3. Contacter le développeur

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

---

**Développé avec ❤️ pour les professionnels de santé**