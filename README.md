# L'AFRIQUE - Site de Presse Footballistique

Un site web moderne et épuré dédié à la couverture du football africain, avec une gestion d'articles avancée et un design responsive.

## 🚀 Fonctionnalités

- **Design moderne et épuré** avec des transitions fluides
- **Navigation responsive** avec menu hamburger pour mobile
- **Gestion d'articles avancée** avec filtres par catégorie
- **Animations fluides** utilisant Framer Motion
- **Interface utilisateur intuitive** avec boutons non arrondis
- **Polices modernes** (Inter et Poppins)
- **Système de routage complet** avec React Router
- **Composants réutilisables** et modulaires
- **Optimisé pour mobile** et desktop

## 🎨 Design

- **Style épuré** avec des couleurs chaudes inspirées de l'Afrique
- **Transitions fluides** entre les pages et composants
- **Boutons modernes** avec des coins légèrement arrondis
- **Palette de couleurs** personnalisée avec des tons orange et bleu
- **Typographie moderne** utilisant Google Fonts
- **Animations subtiles** pour améliorer l'expérience utilisateur

## 🛠️ Technologies Utilisées

- **React 18** - Framework frontend
- **Vite** - Build tool et serveur de développement
- **Tailwind CSS** - Framework CSS utilitaire
- **Framer Motion** - Animations et transitions
- **React Router** - Navigation et routage
- **Lucide React** - Icônes modernes
- **PostCSS** - Traitement CSS avancé

## 📁 Structure du Projet

```
src/
├── components/          # Composants réutilisables
│   ├── Navbar.jsx      # Barre de navigation
│   ├── Footer.jsx      # Pied de page
│   ├── Hero.jsx        # Section héro
│   ├── ArticleCard.jsx # Carte d'article
│   └── RecentArticles.jsx # Section articles récents
├── pages/              # Pages de l'application
│   ├── HomePage.jsx    # Page d'accueil
│   ├── ActualitesPage.jsx # Page actualités
│   ├── EquipesPage.jsx # Page équipes
│   ├── ChampionnatsPage.jsx # Page championnats
│   ├── TransfertsPage.jsx # Page transferts
│   ├── AnalysesPage.jsx # Page analyses
│   ├── ContactPage.jsx # Page contact
│   └── ArticleDetailPage.jsx # Page détail article
├── App.jsx             # Composant principal
├── main.jsx            # Point d'entrée
└── index.css           # Styles globaux
```

## 🚀 Installation et Démarrage

1. **Cloner le projet**
   ```bash
   git clone <url-du-repo>
   cd l-afrique
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Démarrer le serveur de développement**
   ```bash
   npm run dev
   ```

4. **Ouvrir dans le navigateur**
   ```
   http://localhost:3000
   ```

## 📱 Pages Disponibles

- **Accueil** (`/`) - Page principale avec hero et articles en vedette
- **Actualités** (`/actualites`) - Tous les articles avec filtres
- **Équipes** (`/equipes`) - Équipes nationales africaines
- **Championnats** (`/championnats`) - Compétitions et tournois
- **Transferts** (`/transferts`) - Mouvements du mercato
- **Analyses** (`/analyses`) - Analyses tactiques et statistiques
- **Contact** (`/contact`) - Formulaire de contact et informations
- **Article** (`/article/:id`) - Détail d'un article

## 🎯 Composants Principaux

### Navbar
- Navigation fixe avec effet de transparence
- Menu responsive pour mobile
- Indicateur de page active
- Bouton d'abonnement

### Footer
- Liens organisés par catégorie
- Informations de contact
- Newsletter
- Réseaux sociaux

### Hero
- Section d'accueil avec statistiques
- Articles en vedette
- Appels à l'action
- Indicateur de défilement

### ArticleCard
- Affichage des articles avec variantes
- Métadonnées complètes
- Animations au survol
- Responsive design

## 🎨 Personnalisation

### Couleurs
Les couleurs sont définies dans `tailwind.config.js` :
- **Primary** : Tons orange chauds
- **Secondary** : Tons bleus
- **Accent** : Tons violets

### Polices
- **Inter** : Police principale pour le texte
- **Poppins** : Police pour les titres

### Animations
- **Fade In** : Apparition progressive
- **Slide Up/Down** : Glissements verticaux
- **Scale** : Effets de zoom
- **Hover** : Interactions au survol

## 📱 Responsive Design

- **Mobile First** : Conçu d'abord pour mobile
- **Breakpoints** : sm, md, lg, xl
- **Grilles adaptatives** : Colonnes qui s'ajustent
- **Navigation mobile** : Menu hamburger
- **Images responsives** : Adaptation automatique

## 🚀 Déploiement

1. **Build de production**
   ```bash
   npm run build
   ```

2. **Prévisualisation**
   ```bash
   npm run preview
   ```

3. **Déploiement**
   - Vercel, Netlify, ou tout autre service de déploiement
   - Upload du dossier `dist/` généré

## 🔧 Scripts Disponibles

- `npm run dev` - Démarre le serveur de développement
- `npm run build` - Crée la version de production
- `npm run preview` - Prévisualise la version de production

## 📝 Fonctionnalités Futures

- [ ] Système d'authentification
- [ ] Gestionnaire d'articles backend
- [ ] Système de commentaires
- [ ] Recherche avancée
- [ ] Notifications push
- [ ] Mode sombre
- [ ] PWA (Progressive Web App)

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 📞 Contact

- **Email** : contact@lafrique.com
- **Site Web** : [lafrique.com](https://lafrique.com)
- **GitHub** : [@lafrique](https://github.com/lafrique)

---

**L'AFRIQUE** - Votre source d'information footballistique sur le continent africain ⚽🌍
