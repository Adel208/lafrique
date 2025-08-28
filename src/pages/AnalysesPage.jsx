import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Target } from 'lucide-react';

const AnalysesPage = () => {
  return (
    <div className="AnalysesPage">
      <section className="bg-gradient-to-br from-purple-500 to-purple-700 text-white py-20">
        <div className="container-custom text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Analyses
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-purple-100 max-w-3xl mx-auto"
          >
            Analyses tactiques et statistiques approfondies du football africain
          </motion.p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <BarChart3 className="w-16 h-16 text-purple-600 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Section en Construction
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Cette section sera bientôt disponible avec des analyses tactiques détaillées
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AnalysesPage;
