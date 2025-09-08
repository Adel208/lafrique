import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Filter, Grid, List, ArrowRight, Loader } from 'lucide-react';
import ArticleCard from './ArticleCard';
import { apiService } from '../services/api';

const RecentArticles = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [selectedCategory, setSelectedCategory] = useState('Toutes');
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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

  const filteredArticles = selectedCategory === 'Toutes' 
    ? articles 
    : articles.filter(article => article.category === selectedCategory);

  // Gestion du chargement
  if (loading) {
    return (
      <section className="section-padding bg-gray-50">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-16"
          >
            <Loader className="w-16 h-16 text-primary-600 mx-auto mb-6 animate-spin" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              Chargement des articles...
            </h3>
            <p className="text-gray-500">
              Veuillez patienter pendant que nous récupérons les dernières actualités
            </p>
          </motion.div>
        </div>
      </section>
    );
  }

  // Gestion des erreurs
  if (error) {
    return (
      <section className="section-padding bg-gray-50">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-16"
          >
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
          </motion.div>
        </div>
      </section>
    );
  }

  const containerVariants = {
    grid: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
    list: "space-y-6"
  };

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Articles Récents
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez nos dernières actualités, analyses et reportages sur le football africain
          </p>
        </motion.div>

        {/* Filters and View Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8"
        >
          {/* Category Filter */}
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
                      : 'bg-white text-gray-600 hover:bg-primary-50 hover:text-primary-600 border border-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* View Toggle */}
          <div className="flex items-center bg-white rounded-lg border border-gray-200 p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-md transition-all duration-200 ${
                viewMode === 'grid'
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-500 hover:text-primary-600'
              }`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-md transition-all duration-200 ${
                viewMode === 'list'
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-500 hover:text-primary-600'
              }`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        {/* Articles Grid/List */}
        <motion.div
          key={`${viewMode}-${selectedCategory}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className={containerVariants[viewMode]}
        >
          {filteredArticles.map((article, index) => (
            <ArticleCard
              key={article.id}
              article={article}
              variant={viewMode === 'list' ? 'compact' : 'default'}
              index={index}
            />
          ))}
        </motion.div>

        {/* Load More Button */}
        {filteredArticles.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <button className="btn-outline group">
              Charger plus d'articles
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
            </button>
          </motion.div>
        )}

        {/* No Results */}
        {filteredArticles.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="text-gray-400 mb-4">
              <Filter className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              Aucun article trouvé
            </h3>
            <p className="text-gray-500">
              Aucun article ne correspond à la catégorie sélectionnée.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default RecentArticles;
