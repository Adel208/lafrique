#!/bin/bash

# Script de déploiement pour L'AFRIQUE
echo "🚀 Déploiement de L'AFRIQUE en cours..."

# Build de production
echo "📦 Construction de la version de production..."
npm run build

# Vérification du build
if [ -d "dist" ]; then
    echo "✅ Build réussi !"
    
    # Optionnel : Déploiement sur GitHub Pages
    echo "🌐 Préparation pour GitHub Pages..."
    
    # Création du fichier .nojekyll pour GitHub Pages
    touch dist/.nojekyll
    
    echo "🎉 Site prêt pour le déploiement !"
    echo "📁 Dossier 'dist' créé avec succès"
    echo "🔗 Vous pouvez maintenant déployer le contenu du dossier 'dist'"
    
else
    echo "❌ Erreur lors du build"
    exit 1
fi
