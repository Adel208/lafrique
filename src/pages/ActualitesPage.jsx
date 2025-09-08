import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Filter, TrendingUp, Loader } from 'lucide-react';
import ArticleCard from '../components/ArticleCard';
import SearchBar from '../components/SearchBar';
import { apiService } from '../services/api';

const ActualitesPage = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Toutes');

    // Charger les articles depuis l'API
  useEffect(() => {
    const loadArticles = async () => {
      try {
        setLoading(true);
        const data = await apiService.getAllArticles();
        setArticles(data);
        setError(null);
      } catch (err) {
        setError('Erreur lors du chargement des articles');
        console.error('Erreur API:', err);
      } finally {
        setLoading(false);
      }
    };

    loadArticles();
  }, []);

  const categories = ['Toutes', 'Championnat', 'Transfert', 'Analyse', 'Interview', 'Actualité'];

  const filteredArticles = articles.filter(article => {
    const matchesCategory = selectedCategory === 'Toutes' || article.category === selectedCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Gestion du chargement
  if (loading) {
    return (
      <div className="ActualitesPage">
        <section className="bg-gradient-to-br from-primary-500 to-primary-700 text-white py-20">
          <div className="container-custom text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              Actualités Football
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-xl text-primary-100 max-w-3xl mx-auto"
            >
              Restez informés des dernières actualités du football africain en temps réel
            </motion.p>
          </div>
        </section>
        
        <section className="py-16 bg-gray-50">
          <div className="container-custom text-center">
            <Loader className="w-16 h-16 text-primary-600 mx-auto mb-6 animate-spin" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              Chargement des articles...
            </h3>
            <p className="text-gray-500">
              Veuillez patienter pendant que nous récupérons les dernières actualités
            </p>
          </div>
        </section>
      </div>
    );
  }

  // Gestion des erreurs
  if (error) {
    return (
      <div className="ActualitesPage">
        <section className="bg-gradient-to-br from-primary-500 to-primary-700 text-white py-20">
          <div className="container-custom text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              Actualités Football
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-xl text-primary-100 max-w-3xl mx-auto"
            >
              Restez informés des dernières actualités du football africain en temps réel
            </motion.p>
          </div>
        </section>
        
        <section className="py-16 bg-gray-50">
          <div className="container-custom text-center">
            <div className="text-red-500 mb-4">
              <Filter className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              Erreur de chargement
            </h3>
            <p className="text-gray-500 mb-4">
              {error}
            </p>
            <button 
              onClick={() => window.location.reload()}
              className="btn-primary"
            >
              Réessayer
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="ActualitesPage">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-500 to-primary-700 text-white py-20">
        <div className="container-custom text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Actualités Football
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-primary-100 max-w-3xl mx-auto"
          >
            Restez informés des dernières actualités du football africain en temps réel
          </motion.p>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-white border-b border-gray-200">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search Bar */}
            <div className="flex-1 max-w-md">
              <SearchBar 
                onSearch={setSearchTerm}
                placeholder="Rechercher un article..."
              />
            </div>

            {/* Category Filters */}
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-500" />
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      selectedCategory === category
                        ? 'bg-primary-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-600 hover:bg-primary-50 hover:text-primary-600'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          {filteredArticles.length > 0 ? (
            <>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-gray-900">
                  {selectedCategory === 'Toutes' ? 'Tous les articles' : `Articles ${selectedCategory}`}
                </h2>
                <span className="text-gray-600">
                  {filteredArticles.length} article{filteredArticles.length > 1 ? 's' : ''} trouvé{filteredArticles.length > 1 ? 's' : ''}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredArticles.map((article, index) => (
                  <ArticleCard
                    key={article.id}
                    article={article}
                    index={index}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-16">
              <div className="text-gray-400 mb-4">
                <Search className="w-16 h-16 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                Aucun article trouvé
              </h3>
              <p className="text-gray-500">
                Aucun article ne correspond à vos critères de recherche.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <TrendingUp className="w-16 h-16 text-primary-600 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Restez informé
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Recevez nos dernières actualités directement dans votre boîte mail
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <button className="btn-primary whitespace-nowrap">
                S'abonner
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ActualitesPage;
