import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Calendar, Users } from 'lucide-react';

const ChampionnatsPage = () => {
  const championships = [
    {
      name: 'CAN 2025',
      country: 'Maroc',
      dates: 'Juin-Juillet 2025',
      teams: 24,
      status: 'À venir',
      description: 'La 35ème édition de la Coupe d\'Afrique des Nations'
    },
    {
      name: 'Championnat d\'Afrique des Nations',
      country: 'Tanzanie',
      dates: 'Janvier 2024',
      teams: 16,
      status: 'Terminé',
      description: 'Compétition des équipes locales africaines'
    },
    {
      name: 'CAN U23',
      country: 'Maroc',
      dates: 'Juin 2023',
      teams: 8,
      status: 'Terminé',
      description: 'Championnat d\'Afrique des moins de 23 ans'
    }
  ];

  return (
    <div className="ChampionnatsPage">
      <section className="bg-gradient-to-br from-accent-500 to-accent-700 text-white py-20">
        <div className="container-custom text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Championnats
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-accent-100 max-w-3xl mx-auto"
          >
            Découvrez tous les championnats et compétitions du football africain
          </motion.p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {championships.map((champ, index) => (
              <motion.div
                key={champ.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-6 hover:shadow-xl transition-all duration-300"
              >
                <div className="text-center mb-6">
                  <Trophy className="w-16 h-16 text-accent-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{champ.name}</h3>
                  <p className="text-gray-600">{champ.description}</p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Pays hôte :</span>
                    <span className="font-semibold text-gray-900">{champ.country}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Dates :</span>
                    <span className="font-semibold text-gray-900">{champ.dates}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Équipes :</span>
                    <span className="font-semibold text-gray-900">{champ.teams}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Statut :</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      champ.status === 'À venir' 
                        ? 'bg-blue-100 text-blue-700' 
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {champ.status}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ChampionnatsPage;
