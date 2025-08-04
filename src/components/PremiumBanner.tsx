import React from 'react';
import { motion } from 'framer-motion';
import { FaShieldAlt, FaRoute, FaTaxi, FaBan, FaBell } from 'react-icons/fa';

const PremiumBanner: React.FC = () => {
  return (
    <div className="container mx-auto px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Passez à <span className="text-yellow-300">Premium</span>
          </h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Sécurité maximale et tranquillité d'esprit pour seulement 3,99€/mois
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Free Plan */}
          <motion.div 
            className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ y: -5 }}
          >
            <div className="flex items-center mb-6">
              <div className="p-3 rounded-full bg-blue-700/50 mr-4">
                <FaShieldAlt className="text-2xl text-blue-300" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Gratuit</h3>
                <p className="text-blue-200">Sécurité basique</p>
              </div>
            </div>
            
            <div className="mb-6">
              <span className="text-3xl font-bold">0€</span>
              <span className="text-blue-300">/mois</span>
              <p className="text-blue-200 text-sm mt-1">Avec publicités</p>
            </div>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-center">
                <div className="text-green-400 mr-3">✓</div>
                <span>Géolocalisation standard</span>
              </li>
              <li className="flex items-center">
                <div className="text-green-400 mr-3">✓</div>
                <span>Bouton d'alerte d'urgence</span>
              </li>
              <li className="flex items-center">
                <div className="text-green-400 mr-3">✓</div>
                <span>Points d'intérêt sécuritaires</span>
              </li>
              <li className="flex items-center opacity-50">
                <div className="text-red-400 mr-3">✗</div>
                <span>Itinéraires sécurisés personnalisés</span>
              </li>
              <li className="flex items-center opacity-50">
                <div className="text-red-400 mr-3">✗</div>
                <span>Taxis sécurisés partenaires</span>
              </li>
              <li className="flex items-center opacity-50">
                <div className="text-red-400 mr-3">✗</div>
                <span>Sans publicité</span>
              </li>
            </ul>
            
            <motion.button
              className="w-full bg-white/20 hover:bg-white/30 text-white font-bold py-3 px-4 rounded-xl transition-colors"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              Version actuelle
            </motion.button>
          </motion.div>

          {/* Premium Plan */}
          <motion.div 
            className="bg-gradient-to-br from-indigo-600 to-blue-700 p-6 rounded-2xl shadow-lg relative border border-cyan-400/30"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ y: -5 }}
          >
            {/* Badge */}
            <div className="absolute -top-4 -right-4">
              <div className="bg-yellow-400 text-indigo-900 text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                RECOMMANDÉ
              </div>
            </div>
            
            <div className="flex items-center mb-6">
              <div className="p-3 rounded-full bg-yellow-300 mr-4">
                <FaShieldAlt className="text-2xl text-indigo-900" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Premium</h3>
                <p className="text-blue-100">Sécurité avancée</p>
              </div>
            </div>
            
            <div className="mb-6">
              <span className="text-3xl font-bold">3,99€</span>
              <span className="text-blue-200">/mois</span>
              <p className="text-blue-100 text-sm mt-1">Sans publicités</p>
            </div>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-center">
                <div className="text-green-300 mr-3">✓</div>
                <span>Géolocalisation avancée</span>
              </li>
              <li className="flex items-center">
                <div className="text-green-300 mr-3">✓</div>
                <span>Bouton d'alerte d'urgence prioritaire</span>
              </li>
              <li className="flex items-center">
                <div className="text-green-300 mr-3">✓</div>
                <span>Points d'intérêt sécuritaires étendus</span>
              </li>
              <li className="flex items-center">
                <div className="text-green-300 mr-3">✓</div>
                <span>Itinéraires sécurisés personnalisés</span>
              </li>
              <li className="flex items-center">
                <div className="text-green-300 mr-3">✓</div>
                <span>Accès aux taxis sécurisés partenaires</span>
              </li>
              <li className="flex items-center">
                <div className="text-green-300 mr-3">✓</div>
                <span>Sans publicité</span>
              </li>
            </ul>
            
            <motion.button
              className="w-full bg-yellow-400 hover:bg-yellow-500 text-indigo-900 font-bold py-3 px-4 rounded-xl transition-colors"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              Passer à Premium
            </motion.button>
          </motion.div>
        </div>

        {/* Premium Features Icons */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="text-center">
            <div className="bg-white/10 rounded-full p-4 w-16 h-16 mx-auto flex items-center justify-center mb-3">
              <FaRoute className="text-2xl text-yellow-300" />
            </div>
            <h4 className="font-semibold">Itinéraires Sécurisés</h4>
          </div>
          <div className="text-center">
            <div className="bg-white/10 rounded-full p-4 w-16 h-16 mx-auto flex items-center justify-center mb-3">
              <FaTaxi className="text-2xl text-yellow-300" />
            </div>
            <h4 className="font-semibold">Taxis Vérifiés</h4>
          </div>
          <div className="text-center">
            <div className="bg-white/10 rounded-full p-4 w-16 h-16 mx-auto flex items-center justify-center mb-3">
              <FaBan className="text-2xl text-yellow-300" />
            </div>
            <h4 className="font-semibold">Sans Publicité</h4>
          </div>
          <div className="text-center">
            <div className="bg-white/10 rounded-full p-4 w-16 h-16 mx-auto flex items-center justify-center mb-3">
              <FaBell className="text-2xl text-yellow-300" />
            </div>
            <h4 className="font-semibold">Alertes Prioritaires</h4>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PremiumBanner;
