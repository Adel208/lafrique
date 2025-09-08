#!/bin/bash

# Script de déploiement Vercel pour L'AFRIQUE
echo "🚀 Déploiement Vercel de L'AFRIQUE en cours..."

# Build de production
echo "📦 Construction de la version de production..."
npm run build

# Vérification du build
if [ -d "dist" ]; then
    echo "✅ Build réussi !"
    
    # Vérifier si Vercel CLI est installé
    if ! command -v vercel &> /dev/null; then
        echo "📦 Installation de Vercel CLI..."
        npm install -g vercel
    fi
    
    # Déploiement
    echo "🌐 Déploiement sur Vercel..."
    vercel --prod
    
    echo "🎉 Déploiement Vercel réussi !"
    echo "🔗 Vérifiez l'URL dans votre terminal"
    
else
    echo "❌ Erreur lors du build"
    exit 1
fi
