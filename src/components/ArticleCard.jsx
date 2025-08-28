import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, User, Eye, ArrowRight } from 'lucide-react';

const ArticleCard = ({ article, variant = 'default', index = 0 }) => {
  const {
    id,
    title,
    excerpt,
    image,
    category,
    author,
    publishDate,
    readTime,
    views,
    featured = false
  } = article;

  const variants = {
    default: {
      className: "card overflow-hidden group",
      imageClass: "w-full h-48 md:h-56 object-cover group-hover:scale-105 transition-transform duration-500",
      contentClass: "p-6",
      titleClass: "text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors duration-200 mb-3 line-clamp-2",
      excerptClass: "text-gray-600 mb-4 line-clamp-3"
    },
    featured: {
      className: "card overflow-hidden group col-span-1 md:col-span-2",
      imageClass: "w-full h-64 md:h-80 object-cover group-hover:scale-105 transition-transform duration-500",
      contentClass: "p-8",
      titleClass: "text-2xl md:text-3xl font-bold text-gray-900 group-hover:text-primary-600 transition-transform duration-200 mb-4 line-clamp-2",
      excerptClass: "text-gray-600 mb-6 text-lg line-clamp-3"
    },
    compact: {
      className: "card overflow-hidden group",
      imageClass: "w-full h-32 object-cover group-hover:scale-105 transition-transform duration-500",
      contentClass: "p-4",
      titleClass: "text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors duration-200 mb-2 line-clamp-2",
      excerptClass: "text-gray-600 mb-3 text-sm line-clamp-2"
    }
  };

  const currentVariant = variants[variant];

  const formatDate = (date) => {
    const now = new Date();
    const articleDate = new Date(date);
    const diffTime = Math.abs(now - articleDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Hier';
    if (diffDays < 7) return `Il y a ${diffDays} jours`;
    if (diffDays < 30) return `Il y a ${Math.ceil(diffDays / 7)} semaines`;
    return articleDate.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  const getCategoryColor = (cat) => {
    const colors = {
      'Championnat': 'bg-blue-100 text-blue-700',
      'Transfert': 'bg-green-100 text-green-700',
      'Analyse': 'bg-purple-100 text-purple-700',
      'Interview': 'bg-orange-100 text-orange-700',
      'Actualité': 'bg-red-100 text-red-700',
      'default': 'bg-gray-100 text-gray-700'
    };
    return colors[cat] || colors.default;
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className={currentVariant.className}
    >
      <Link to={`/article/${id}`}>
        {/* Image */}
        <div className="relative overflow-hidden">
          <img
            src={image}
            alt={title}
            className={currentVariant.imageClass}
          />
          {featured && (
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 bg-primary-600 text-white text-sm font-medium rounded-full">
                À la une
              </span>
            </div>
          )}
          <div className="absolute top-4 right-4">
            <span className={`px-3 py-1 text-sm font-medium rounded-full ${getCategoryColor(category)}`}>
              {category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className={currentVariant.contentClass}>
          {/* Meta Information */}
          <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <User className="w-4 h-4" />
                <span>{author}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{readTime} min</span>
              </div>
            </div>
            {views && (
              <div className="flex items-center space-x-1">
                <Eye className="w-4 h-4" />
                <span>{views.toLocaleString()}</span>
              </div>
            )}
          </div>

          {/* Title */}
          <h3 className={currentVariant.titleClass}>
            {title}
          </h3>

          {/* Excerpt */}
          <p className={currentVariant.excerptClass}>
            {excerpt}
          </p>

          {/* Date and Read More */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">
              {formatDate(publishDate)}
            </span>
            <div className="flex items-center text-primary-600 font-medium group-hover:text-primary-700 transition-colors duration-200">
              Lire la suite
              <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-200" />
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
};

export default ArticleCard;
