import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import MapSection from '../components/MapSection';
import SafetyAlertButton from '../components/SafetyAlertButton';
import FeatureCard from '../components/FeatureCard';
import PremiumBanner from '../components/PremiumBanner';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-indigo-900 to-blue-800 text-white">
      <Header />
      
      {/* Hero Section */}
      <motion.section 
        className="relative flex flex-col items-center justify-center px-4 py-16 md:py-24"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div 
          className="absolute inset-0 z-0 opacity-20"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
        >
          <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1580893246395-52aead8960dc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80')] bg-cover bg-center"></div>
        </motion.div>
        
        <div className="container mx-auto z-10">
          <motion.div 
            className="max-w-2xl mx-auto text-center"
            initial={{ y: 50 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              Sécurité Urbaine<br/>
              <span className="text-cyan-300">À Portée de Main</span>
            </motion.h1>
            <motion.p 
              className="text-lg md:text-xl mb-8 text-blue-100"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
            >
              Naviguez en toute sécurité dans la ville de Liège grâce à notre application de géolocalisation et d'alerte d'urgence.
            </motion.p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <button className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
                Télécharger Gratuitement
              </button>
              <button className="bg-transparent border-2 border-white hover:bg-white/20 text-white font-bold py-3 px-8 rounded-full transition-all duration-300">
                En Savoir Plus
              </button>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
      
      {/* Features Section */}
      <motion.section 
        className="py-16 bg-white text-gray-800"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-4">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-center mb-12 text-indigo-900"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Fonctionnalités Principales
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              title="Géolocalisation en Temps Réel" 
              description="Localisez-vous instantanément et découvrez les zones sûres à proximité pour une navigation sécurisée."
              iconType="map"
              delay={0.2}
            />
            <FeatureCard 
              title="Bouton d'Alerte d'Urgence" 
              description="En un seul geste, alertez les services d'urgence et partagez votre position exacte."
              iconType="alert"
              delay={0.4}
            />
            <FeatureCard 
              title="Itinéraires Sécurisés" 
              description="Recevez des recommandations d'itinéraires optimisés pour votre sécurité selon l'heure et le lieu."
              iconType="route"
              delay={0.6}
            />
          </div>
        </div>
      </motion.section>
      
      {/* Map Demo Section */}
      <motion.section 
        className="py-16 bg-gray-100"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-4">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-center mb-8 text-indigo-900"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Visualisez Votre Sécurité
          </motion.h2>
          <motion.p 
            className="text-lg text-center max-w-3xl mx-auto mb-12 text-gray-600"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Notre carte interactive vous permet de repérer instantanément les zones sûres, les services d'urgence à proximité et de planifier des itinéraires sécurisés.
          </motion.p>
          
          <MapSection />
        </div>
      </motion.section>
      
      {/* Safety Alert Demo */}
      <motion.section 
        className="py-16 bg-indigo-900 text-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-4">
          <motion.div 
            className="max-w-4xl mx-auto text-center"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Un Geste Peut Faire La Différence</h2>
            <p className="text-xl mb-10 text-blue-100">
              Notre bouton d'alerte d'urgence est conçu pour être accessible instantanément, permettant de contacter rapidement les services de secours.
            </p>
            
            <SafetyAlertButton />
          </motion.div>
        </div>
      </motion.section>
      
      {/* Premium Offer */}
      <motion.section 
        className="py-16 bg-gradient-to-r from-blue-700 to-indigo-800 text-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <PremiumBanner />
      </motion.section>
      
      {/* Testimonial */}
      <motion.section 
        className="py-16 bg-white text-gray-800"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div 
            className="bg-gradient-to-r from-blue-50 to-indigo-50 p-8 rounded-2xl shadow-lg"
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full overflow-hidden mb-4">
                <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=776&q=80" 
                     alt="Témoignage utilisateur" 
                     className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl font-bold mb-2">Marie L.</h3>
              <p className="text-indigo-600 mb-4">Utilisatrice Premium</p>
              <p className="italic text-gray-600 text-lg">
                "Cette application a changé ma façon de me déplacer en ville. Je me sens beaucoup plus en sécurité, surtout le soir. L'abonnement premium vaut vraiment le coup pour les itinéraires sécurisés et l'accès aux taxis vérifiés."
              </p>
              <div className="flex mt-4 text-yellow-500">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>
      
      <Footer />
    </div>
  );
};

export default Home;
