import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, User, Eye, Share2, Heart, MessageCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const ArticleDetailPage = () => {
  const { id } = useParams();

  // Article d'exemple (en réalité, vous récupéreriez cela depuis une API)
  const article = {
    id: id,
    title: 'CAN 2025 : Le Maroc confirme son statut de favori',
    excerpt: 'L\'équipe nationale marocaine a impressionné lors de ses derniers matchs de préparation, confirmant son statut de favori pour la prochaine Coupe d\'Afrique des Nations.',
    content: `
      <p>L'équipe nationale marocaine continue d'impressionner sur la scène internationale. Après sa performance historique lors de la Coupe du Monde 2022 au Qatar, où elle est devenue la première équipe africaine à atteindre les demi-finales, le Maroc confirme son statut de favori pour la prochaine Coupe d'Afrique des Nations.</p>
      
      <h2>Une équipe en pleine confiance</h2>
      <p>Dirigée par Walid Regragui, l'équipe marocaine a développé un style de jeu moderne et efficace. La combinaison de joueurs expérimentés comme Hakim Ziyech et Achraf Hakimi avec de jeunes talents prometteurs crée un équilibre parfait sur le terrain.</p>
      
      <p>Lors des derniers matchs de préparation, le Maroc a démontré une cohésion d'équipe exceptionnelle et une capacité à s'adapter aux différents styles de jeu de ses adversaires. Cette flexibilité tactique sera un atout majeur lors de la CAN 2025.</p>
      
      <h2>Les points forts de l'équipe</h2>
      <ul>
        <li><strong>Défense solide :</strong> Avec des joueurs comme Romain Saïss et Nayef Aguerd, la défense marocaine est l'une des plus redoutables du continent.</li>
        <li><strong>Milieu créatif :</strong> La présence de Ziyech et Sofiane Amrabat offre une créativité et une vision du jeu exceptionnelles.</li>
        <li><strong>Attaque efficace :</strong> Youssef En-Nesyri et ses coéquipiers ont démontré leur efficacité devant le but.</li>
      </ul>
      
      <h2>Les défis à venir</h2>
      <p>Malgré son statut de favori, le Maroc devra faire face à une concurrence féroce. Des équipes comme le Sénégal, l'Égypte et le Nigeria représentent des adversaires redoutables qui pourraient créer la surprise.</p>
      
      <p>La pression sera également importante pour l'équipe marocaine, qui devra gérer les attentes de ses supporters et de toute la nation. Cependant, l'expérience acquise lors de la Coupe du Monde devrait les aider à gérer cette pression.</p>
    `,
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=600&fit=crop',
    category: 'Championnat',
    author: 'Ahmed Benali',
    publishDate: new Date('2024-01-15T10:30:00'),
    readTime: 5,
    views: 15420,
    featured: true,
    tags: ['CAN 2025', 'Maroc', 'Football', 'Championnat']
  };

  const relatedArticles = [
    {
      id: 2,
      title: 'Sadio Mané : "Je veux aider l\'Al-Nassr à gagner des titres"',
      excerpt: 'L\'attaquant sénégalais s\'est exprimé lors de sa présentation officielle...',
      image: 'https://images.unsplash.com/photo-1552318965-6e6be7484ada?w=400&h=250&fit=crop',
      category: 'Transfert',
      publishDate: new Date('2024-01-15T08:15:00')
    },
    {
      id: 3,
      title: 'Analyse : La révolution tactique du football nigérian',
      excerpt: 'Le Nigeria a adopté une approche tactique moderne...',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=250&fit=crop',
      category: 'Analyse',
      publishDate: new Date('2024-01-14T16:45:00')
    }
  ];

  const formatDate = (date) => {
    return date.toLocaleDateString('fr-FR', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  return (
    <div className="ArticleDetailPage">
      {/* Back Button */}
      <div className="container-custom pt-8">
        <Link 
          to="/actualites"
          className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 transition-colors duration-200"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Retour aux actualités</span>
        </Link>
      </div>

      {/* Article Header */}
      <section className="py-8">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Category and Date */}
            <div className="flex items-center space-x-4 mb-6">
              <span className="px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                {article.category}
              </span>
              <span className="text-gray-500 text-sm">
                {formatDate(article.publishDate)}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              {article.title}
            </h1>

            {/* Excerpt */}
            <p className="text-xl text-gray-600 mb-8 max-w-4xl">
              {article.excerpt}
            </p>

            {/* Meta Information */}
            <div className="flex flex-wrap items-center justify-between gap-4 py-6 border-t border-b border-gray-200">
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <User className="w-5 h-5 text-gray-500" />
                  <span className="text-gray-700">{article.author}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-gray-500" />
                  <span className="text-gray-700">{article.readTime} min de lecture</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Eye className="w-5 h-5 text-gray-500" />
                  <span className="text-gray-700">{article.views.toLocaleString()} vues</span>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <button className="flex items-center space-x-2 text-gray-600 hover:text-red-500 transition-colors duration-200">
                  <Heart className="w-5 h-5" />
                  <span>J'aime</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-500 transition-colors duration-200">
                  <Share2 className="w-5 h-5" />
                  <span>Partager</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Article Image */}
      <section className="py-8">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-96 md:h-[500px] object-cover rounded-lg shadow-lg"
            />
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-8">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Main Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="lg:col-span-3"
            >
              <div 
                className="prose prose-lg max-w-none"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />

              {/* Tags */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-primary-100 hover:text-primary-700 transition-colors duration-200 cursor-pointer"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="lg:col-span-1"
            >
              {/* Author Info */}
              <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">À propos de l'auteur</h3>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center text-white font-semibold">
                    {article.author.charAt(0)}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{article.author}</div>
                    <div className="text-sm text-gray-600">Journaliste sportif</div>
                  </div>
                </div>
              </div>

              {/* Related Articles */}
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Articles similaires</h3>
                <div className="space-y-4">
                  {relatedArticles.map((relatedArticle) => (
                    <Link
                      key={relatedArticle.id}
                      to={`/article/${relatedArticle.id}`}
                      className="block group"
                    >
                      <div className="flex space-x-3">
                        <img
                          src={relatedArticle.image}
                          alt={relatedArticle.title}
                          className="w-20 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <div className="text-xs text-primary-600 font-medium mb-1">
                            {relatedArticle.category}
                          </div>
                          <h4 className="text-sm font-medium text-gray-900 group-hover:text-primary-600 transition-colors duration-200 line-clamp-2">
                            {relatedArticle.title}
                          </h4>
                          <div className="text-xs text-gray-500 mt-1">
                            {formatDate(relatedArticle.publishDate)}
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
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

export default ArticleDetailPage;
