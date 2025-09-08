import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, User, Eye, Share2, Heart, MessageCircle, ArrowLeft, Loader } from 'lucide-react';
import { Link } from 'react-router-dom';
import { apiService } from '../services/api';

const ArticleDetailPage = () => {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [relatedArticles, setRelatedArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Charger l'article et les articles liés depuis l'API
  useEffect(() => {
    const loadArticle = async () => {
      try {
        setLoading(true);
        const [articleData, relatedData] = await Promise.all([
          apiService.getArticleById(id),
          apiService.getRelatedArticles(id, 3)
        ]);
        
        if (articleData) {
          setArticle(articleData);
          setRelatedArticles(relatedData);
        } else {
          setError('Article non trouvé');
        }
      } catch (err) {
        setError('Erreur lors du chargement de l\'article');
        console.error('Erreur API:', err);
      } finally {
        setLoading(false);
      }
    };

      if (id) {
    loadArticle();
  }
}, [id]);

  // Gestion du chargement
  if (loading) {
    return (
      <div className="ArticleDetailPage">
        <div className="container-custom pt-8">
          <Link 
            to="/actualites"
            className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 transition-colors duration-200"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Retour aux actualités</span>
          </Link>
        </div>
        
        <section className="py-16 bg-gray-50">
          <div className="container-custom text-center">
            <Loader className="w-16 h-16 text-primary-600 mx-auto mb-6 animate-spin" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              Chargement de l'article...
            </h3>
            <p className="text-gray-500">
              Veuillez patienter pendant que nous récupérons l'article
            </p>
          </div>
        </section>
      </div>
    );
  }

  // Gestion des erreurs
  if (error || !article) {
    return (
      <div className="ArticleDetailPage">
        <div className="container-custom pt-8">
          <Link 
            to="/actualites"
            className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 transition-colors duration-200"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Retour aux actualités</span>
          </Link>
        </div>
        
        <section className="py-16 bg-gray-50">
          <div className="container-custom text-center">
            <div className="text-red-500 mb-4">
              <MessageCircle className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              Erreur de chargement
            </h3>
            <p className="text-gray-500 mb-4">
              {error || 'Article non trouvé'}
            </p>
            <Link to="/actualites" className="btn-primary">
              Retour aux actualités
            </Link>
          </div>
        </section>
      </div>
    );
  }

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
