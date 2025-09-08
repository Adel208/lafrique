#!/bin/bash

# Script de déploiement Netlify pour L'AFRIQUE
echo "🚀 Déploiement Netlify de L'AFRIQUE en cours..."

# Build de production
echo "📦 Construction de la version de production..."
npm run build

# Vérification du build
if [ -d "dist" ]; then
    echo "✅ Build réussi !"
    
    # Vérifier si Netlify CLI est installé
    if ! command -v netlify &> /dev/null; then
        echo "📦 Installation de Netlify CLI..."
        npm install -g netlify-cli
    fi
    
    # Déploiement
    echo "🌐 Déploiement sur Netlify..."
    netlify deploy --prod --dir=dist
    
    echo "🎉 Déploiement Netlify réussi !"
    echo "🔗 Vérifiez l'URL dans votre terminal"
    
else
    echo "❌ Erreur lors du build"
    exit 1
fi
