import React from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, TrendingUp } from 'lucide-react';
import ArticleCard from '../components/ArticleCard';

const ActualitesPage = () => {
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
  const [selectedCategory, setSelectedCategory] = React.useState('Toutes');
  const [searchTerm, setSearchTerm] = React.useState('');

  const filteredArticles = articles.filter(article => {
    const matchesCategory = selectedCategory === 'Toutes' || article.category === selectedCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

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
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Rechercher un article..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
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
