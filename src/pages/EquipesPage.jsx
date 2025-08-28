import React from 'react';
import { motion } from 'framer-motion';
import { Users, Trophy, Flag } from 'lucide-react';

const EquipesPage = () => {
  const teams = [
    {
      name: 'Maroc',
      flag: '🇲🇦',
      region: 'Afrique du Nord',
      ranking: 13,
      trophies: ['CAN 1976'],
      players: ['Hakim Ziyech', 'Achraf Hakimi', 'Youssef En-Nesyri']
    },
    {
      name: 'Sénégal',
      flag: '🇸🇳',
      region: 'Afrique de l\'Ouest',
      ranking: 20,
      trophies: ['CAN 2021'],
      players: ['Sadio Mané', 'Kalidou Koulibaly', 'Édouard Mendy']
    },
    {
      name: 'Nigeria',
      flag: '🇳🇬',
      region: 'Afrique de l\'Ouest',
      ranking: 28,
      trophies: ['CAN 1980', 'CAN 1994', 'CAN 2013'],
      players: ['Victor Osimhen', 'Wilfred Ndidi', 'Kelechi Iheanacho']
    },
    {
      name: 'Égypte',
      flag: '🇪🇬',
      region: 'Afrique du Nord',
      ranking: 35,
      trophies: ['CAN 1957', 'CAN 1959', 'CAN 1986', 'CAN 1998', 'CAN 2006', 'CAN 2008', 'CAN 2010'],
      players: ['Mohamed Salah', 'Mohamed Elneny', 'Ahmed Hegazi']
    },
    {
      name: 'Côte d\'Ivoire',
      flag: '🇨🇮',
      region: 'Afrique de l\'Ouest',
      ranking: 49,
      trophies: ['CAN 1992', 'CAN 2015'],
      players: ['Sébastien Haller', 'Wilfried Zaha', 'Nicolas Pépé']
    },
    {
      name: 'Algérie',
      flag: '🇩🇿',
      region: 'Afrique du Nord',
      ranking: 30,
      trophies: ['CAN 1990', 'CAN 2019'],
      players: ['Riyad Mahrez', 'Ismaël Bennacer', 'Yacine Brahimi']
    }
  ];

  return (
    <div className="EquipesPage">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-secondary-500 to-secondary-700 text-white py-20">
        <div className="container-custom text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Équipes Nationales
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-secondary-100 max-w-3xl mx-auto"
          >
            Découvrez les équipes nationales africaines et leurs joueurs stars
          </motion.p>
        </div>
      </section>

      {/* Teams Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teams.map((team, index) => (
              <motion.div
                key={team.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-6 hover:shadow-xl transition-all duration-300"
              >
                <div className="text-center mb-6">
                  <div className="text-6xl mb-4">{team.flag}</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{team.name}</h3>
                  <div className="flex items-center justify-center space-x-2 text-gray-600">
                    <Flag className="w-4 h-4" />
                    <span className="text-sm">{team.region}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Classement FIFA :</span>
                    <span className="font-semibold text-gray-900">#{team.ranking}</span>
                  </div>

                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <Trophy className="w-4 h-4 text-yellow-500" />
                      <span className="text-sm font-medium text-gray-700">Trophées CAN</span>
                    </div>
                    <div className="text-sm text-gray-600">
                      {team.trophies.length > 0 ? team.trophies.join(', ') : 'Aucun trophée'}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <Users className="w-4 h-4 text-blue-500" />
                      <span className="text-sm font-medium text-gray-700">Joueurs clés</span>
                    </div>
                    <div className="text-sm text-gray-600">
                      {team.players.join(', ')}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Statistiques des Équipes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary-600 mb-2">54</div>
                <div className="text-gray-600">Équipes nationales</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-secondary-600 mb-2">5</div>
                <div className="text-gray-600">Régions représentées</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent-600 mb-2">1000+</div>
                <div className="text-gray-600">Joueurs professionnels</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default EquipesPage;
