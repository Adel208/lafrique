import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter, Grid, List, ArrowRight } from 'lucide-react';
import ArticleCard from './ArticleCard';

const RecentArticles = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [selectedCategory, setSelectedCategory] = useState('Toutes');

  // Données d'exemple pour les articles
  const articles = [
    {
      id: 1,
      title: 'CAN 2025 : Le Maroc confirme son statut de favori',
      excerpt: 'L\'équipe nationale marocaine a impressionné lors de ses derniers matchs de préparation, confirmant son statut de favori pour la prochaine Coupe d\'Afrique des Nations.',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
      category: 'Championnat',
      author: 'Ahmed Benali',
      publishDate: new Date('2024-01-15T10:30:00'),
      readTime: 5,
      views: 15420,
      featured: true
    },
    {
      id: 2,
      title: 'Sadio Mané : "Je veux aider l\'Al-Nassr à gagner des titres"',
      excerpt: 'L\'attaquant sénégalais s\'est exprimé lors de sa présentation officielle avec le club saoudien, partageant ses ambitions pour la saison à venir.',
      image: 'https://images.unsplash.com/photo-1552318965-6e6be7484ada?w=800&h=600&fit=crop',
      category: 'Transfert',
      author: 'Fatou Ndiaye',
      publishDate: new Date('2024-01-15T08:15:00'),
      readTime: 4,
      views: 12850
    },
    {
      id: 3,
      title: 'Analyse : La révolution tactique du football nigérian',
      excerpt: 'Le Nigeria a adopté une approche tactique moderne qui pourrait bien surprendre lors des prochaines compétitions internationales.',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
      category: 'Analyse',
      author: 'Kemi Adebayo',
      publishDate: new Date('2024-01-14T16:45:00'),
      readTime: 8,
      views: 9870
    },
    {
      id: 4,
      title: 'Interview exclusive : Hakim Ziyech parle de son avenir',
      excerpt: 'Le milieu de terrain marocain s\'est confié à L\'AFRIQUE sur ses projets et ses ambitions pour la suite de sa carrière.',
      image: 'https://images.unsplash.com/photo-1552318965-6e6be7484ada?w=800&h=600&fit=crop',
      category: 'Interview',
      author: 'Youssef El Amrani',
      publishDate: new Date('2024-01-14T14:20:00'),
      readTime: 6,
      views: 11230
    },
    {
      id: 5,
      title: 'Ligue 1 : Le RC Lens vise la qualification européenne',
      excerpt: 'Le club artésien, avec ses nombreux joueurs africains, ambitionne de se qualifier pour les compétitions européennes.',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
      category: 'Championnat',
      author: 'Pierre Dubois',
      publishDate: new Date('2024-01-14T11:10:00'),
      readTime: 4,
      views: 7560
    },
    {
      id: 6,
      title: 'Transfert : Un jeune espoir ivoirien rejoint l\'Ajax',
      excerpt: 'L\'Ajax Amsterdam a officialisé la signature d\'un jeune attaquant ivoirien prometteur pour renforcer son attaque.',
      image: 'https://images.unsplash.com/photo-1552318965-6e6be7484ada?w=800&h=600&fit=crop',
      category: 'Transfert',
      author: 'Kouassi Konan',
      publishDate: new Date('2024-01-13T19:30:00'),
      readTime: 3,
      views: 6540
    }
  ];

  const categories = ['Toutes', 'Championnat', 'Transfert', 'Analyse', 'Interview', 'Actualité'];

  const filteredArticles = selectedCategory === 'Toutes' 
    ? articles 
    : articles.filter(article => article.category === selectedCategory);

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
