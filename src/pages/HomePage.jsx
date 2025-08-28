import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Trophy, Globe } from 'lucide-react';
import Hero from '../components/Hero';
import RecentArticles from '../components/RecentArticles';
import ArticleCard from '../components/ArticleCard';

const HomePage = () => {
  const featuredArticles = [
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
    }
  ];

  const stats = [
    {
      icon: Users,
      number: '500K+',
      label: 'Lecteurs mensuels',
      description: 'Une communauté engagée de passionnés du football africain'
    },
    {
      icon: Trophy,
      number: '50+',
      label: 'Pays couverts',
      description: 'Une couverture complète du continent africain'
    },
    {
      icon: TrendingUp,
      number: '1000+',
      label: 'Articles publiés',
      description: 'Du contenu de qualité mis à jour quotidiennement'
    },
    {
      icon: Globe,
      number: '24/7',
      label: 'Actualités en continu',
      description: 'Restez informés en temps réel'
    }
  ];

  const categories = [
    {
      name: 'Championnats',
      description: 'Suivez tous les championnats africains',
      icon: Trophy,
      color: 'bg-blue-500',
      path: '/championnats'
    },
    {
      name: 'Transferts',
      description: 'Tous les mouvements du mercato',
      icon: TrendingUp,
      color: 'bg-green-500',
      path: '/transferts'
    },
    {
      name: 'Analyses',
      description: 'Analyses tactiques et statistiques',
      icon: Globe,
      color: 'bg-purple-500',
      path: '/analyses'
    },
    {
      name: 'Équipes',
      description: 'Découvrez les équipes africaines',
      icon: Users,
      color: 'bg-orange-500',
      path: '/equipes'
    }
  ];

  return (
    <div className="HomePage">
      {/* Hero Section */}
      <Hero />

      {/* Featured Articles Section */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Articles à la Une
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nos articles les plus populaires et les plus récents sur le football africain
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredArticles.map((article, index) => (
              <ArticleCard
                key={article.id}
                article={article}
                variant="featured"
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-gradient-to-br from-primary-500 to-primary-700 text-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              L'AFRIQUE en Chiffres
            </h2>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              Découvrez l'impact de notre plateforme sur la communauté du football africain
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold mb-2">{stat.number}</div>
                <div className="text-lg font-semibold mb-2">{stat.label}</div>
                <p className="text-primary-100 text-sm">{stat.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Explorez nos Catégories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Trouvez facilement le contenu qui vous intéresse parmi nos différentes sections
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-6 text-center group hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                <div className={`w-16 h-16 ${category.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors duration-200">
                  {category.name}
                </h3>
                <p className="text-gray-600 mb-4">
                  {category.description}
                </p>
                <div className="text-primary-600 font-medium group-hover:text-primary-700 transition-colors duration-200">
                  Découvrir →
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Articles Section */}
      <RecentArticles />
    </div>
  );
};

export default HomePage;
