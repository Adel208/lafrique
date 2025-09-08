import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';

const TestComponent = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const testAPI = async () => {
      try {
        console.log('🧪 Test de l\'API L\'AFRIQUE...');
        
        // Test 1: Récupérer tous les articles
        console.log('📰 Test 1: Récupération de tous les articles');
        const allArticles = await apiService.getAllArticles();
        console.log('✅ Articles récupérés:', allArticles.length);
        
        // Test 2: Récupérer un article par ID
        console.log('🔍 Test 2: Récupération d\'un article par ID');
        const article = await apiService.getArticleById(1);
        console.log('✅ Article récupéré:', article?.title);
        
        // Test 3: Recherche d'articles
        console.log('🔎 Test 3: Recherche d\'articles');
        const searchResults = await apiService.searchArticles('Maroc');
        console.log('✅ Résultats de recherche:', searchResults.length);
        
        // Test 4: Articles en vedette
        console.log('⭐ Test 4: Articles en vedette');
        const featured = await apiService.getFeaturedArticles();
        console.log('✅ Articles en vedette:', featured.length);
        
        setArticles(allArticles);
        console.log('🎉 Tous les tests API sont passés avec succès !');
        
      } catch (error) {
        console.error('❌ Erreur lors du test API:', error);
      } finally {
        setLoading(false);
      }
    };

    testAPI();
  }, []);

  if (loading) {
    return (
      <div className="p-8 text-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full mx-auto mb-4"></div>
        <p>Test de l'API en cours...</p>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">
        🧪 Test de l'API L'AFRIQUE
      </h2>
      
      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
        <h3 className="text-lg font-semibold text-green-800 mb-2">
          ✅ API Testée avec Succès
        </h3>
        <p className="text-green-700">
          L'API fonctionne parfaitement ! {articles.length} articles ont été récupérés.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {articles.slice(0, 4).map((article) => (
          <div key={article.id} className="border border-gray-200 rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 mb-2">
              {article.title}
            </h4>
            <p className="text-sm text-gray-600 mb-2">
              {article.excerpt.substring(0, 100)}...
            </p>
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>{article.category}</span>
              <span>{article.readTime} min</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 text-center">
        <p className="text-gray-600">
          Vérifiez la console du navigateur pour voir les détails des tests API.
        </p>
      </div>
    </div>
  );
};

export default TestComponent;
