# 🚀 Guide de Déploiement - L'AFRIQUE

## 📋 Prérequis

- Node.js 18+ installé
- Compte GitHub avec le repository [lafrique](https://github.com/Adel208/lafrique.git)
- Compte sur une plateforme de déploiement (optionnel)

## 🔧 Configuration Locale

### 1. Initialisation Git
```bash
# Cloner le repository
git clone https://github.com/Adel208/lafrique.git
cd lafrique

# Installer les dépendances
npm install

# Tester en local
npm run dev
```

### 2. Build de Production
```bash
# Construire le site
npm run build

# Prévisualiser le build
npm run preview
```

## 🌐 Déploiement sur GitHub Pages

### Option 1 : Déploiement Automatique (Recommandé)

1. **Activer GitHub Pages** dans les paramètres du repository
2. **Configurer la branche source** : `main` ou `master`
3. **Configurer le dossier** : `/ (root)` ou `/docs`
4. **Le site sera automatiquement déployé** à chaque push sur la branche principale

### Option 2 : Déploiement Manuel

```bash
# Build du site
npm run build

# Ajouter les fichiers
git add .

# Commit
git commit -m "Build pour production"

# Push
git push origin main
```

## 🚀 Déploiement sur Vercel

1. **Installer Vercel CLI**
```bash
npm i -g vercel
```

2. **Déployer**
```bash
vercel
```

3. **Suivre les instructions** et configurer le domaine

## 🌍 Déploiement sur Netlify

1. **Connecter le repository GitHub**
2. **Configurer le build** :
   - Build command : `npm run build`
   - Publish directory : `dist`
3. **Déployer automatiquement**

## 🔗 Configuration du Domaine

### GitHub Pages
- Ajouter un fichier `CNAME` dans le dossier `public/`
- Configurer le domaine dans les paramètres GitHub Pages

### Vercel/Netlify
- Ajouter le domaine dans les paramètres de la plateforme
- Configurer les DNS selon les instructions

## 📱 Vérification du Déploiement

1. **Tester toutes les pages** du site
2. **Vérifier la responsivité** sur mobile
3. **Tester les formulaires** et interactions
4. **Vérifier les performances** avec Lighthouse

## 🛠️ Scripts Utiles

### Script de Déploiement
```bash
# Rendre le script exécutable
chmod +x deploy.sh

# Exécuter le déploiement
./deploy.sh
```

### Commandes NPM
```bash
npm run dev      # Développement local
npm run build    # Build de production
npm run preview  # Prévisualisation du build
```

## 🔍 Résolution de Problèmes

### Erreur de Build
- Vérifier la version de Node.js (18+)
- Nettoyer le cache : `npm run clean`
- Réinstaller les dépendances : `rm -rf node_modules && npm install`

### Problèmes de Routage
- Vérifier la configuration des redirections
- S'assurer que le SPA routing est configuré

### Problèmes de Performance
- Optimiser les images
- Vérifier le bundle size
- Utiliser la compression gzip

## 📞 Support

- **Issues GitHub** : [lafrique/issues](https://github.com/Adel208/lafrique/issues)
- **Documentation** : Voir le README.md
- **Email** : contact@lafrique.com

---

**L'AFRIQUE** - Déploiement réussi ! ⚽🌍
