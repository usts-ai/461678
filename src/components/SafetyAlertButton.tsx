import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaExclamationTriangle, FaPhoneAlt, FaLocationArrow, FaCheckCircle, FaTimes } from 'react-icons/fa';

const SafetyAlertButton: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [showModal, setShowModal] = useState(false);

  const handleAlertClick = () => {
    if (isActive) return;
    setIsActive(true);
    setShowConfirmation(true);
    
    let count = 3;
    const timer = setInterval(() => {
      count--;
      setCountdown(count);
      
      if (count === 0) {
        clearInterval(timer);
        setShowConfirmation(false);
        setShowModal(true);
        
        // Reset after 3 seconds
        setTimeout(() => {
          setIsActive(false);
          setShowModal(false);
        }, 3000);
      }
    }, 1000);
  };

  const cancelAlert = () => {
    setIsActive(false);
    setShowConfirmation(false);
  };

  return (
    <div className="relative">
      {/* Main Alert Button */}
      <motion.div
        className="flex flex-col items-center justify-center max-w-md mx-auto"
        initial={{ scale: 1 }}
        animate={{ scale: isActive ? [1, 1.05, 1] : 1 }}
        transition={{ duration: 0.5, repeat: isActive ? Infinity : 0, repeatType: 'reverse' }}
      >
        <motion.button
          className={`relative w-28 h-28 md:w-36 md:h-36 rounded-full shadow-lg flex items-center justify-center ${
            isActive ? 'bg-red-600' : 'bg-red-500 hover:bg-red-600'
          } transition-colors`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleAlertClick}
        >
          <motion.div
            className="absolute w-full h-full rounded-full bg-red-500 opacity-75"
            animate={{ 
              scale: isActive ? [1, 1.2, 1] : 1,
              opacity: isActive ? [0.7, 0.5, 0.7] : 0.7
            }}
            transition={{ duration: 1.5, repeat: isActive ? Infinity : 0 }}
          />
          <div className="relative z-10 text-white text-center">
            <FaExclamationTriangle className="text-3xl md:text-4xl mx-auto mb-2" />
            <p className="font-bold text-sm md:text-base">ALERTE</p>
          </div>
        </motion.button>
        
        <p className="mt-4 text-center text-cyan-300">
          Appuyez en cas d'urgence
        </p>
        
        <div className="grid grid-cols-2 gap-4 mt-6 w-full">
          <motion.div
            className="bg-white/10 p-4 rounded-lg text-center"
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 300, damping: 10 }}
          >
            <FaPhoneAlt className="text-2xl mx-auto mb-2 text-cyan-300" />
            <p className="text-sm">Appel d'urgence</p>
          </motion.div>
          
          <motion.div
            className="bg-white/10 p-4 rounded-lg text-center"
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 300, damping: 10 }}
          >
            <FaLocationArrow className="text-2xl mx-auto mb-2 text-cyan-300" />
            <p className="text-sm">Partage de position</p>
          </motion.div>
        </div>
      </motion.div>
      
      {/* Confirmation Overlay */}
      {showConfirmation && (
        <motion.div 
          className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div 
            className="bg-white rounded-xl p-6 max-w-md w-full"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            <div className="flex justify-between items-start">
              <h3 className="text-2xl font-bold text-red-600 flex items-center">
                <FaExclamationTriangle className="mr-2" /> Confirmation d'alerte
              </h3>
              <button 
                onClick={cancelAlert}
                className="text-gray-500 hover:text-gray-700"
              >
                <FaTimes size={24} />
              </button>
            </div>
            
            <p className="my-4 text-gray-700">
              Vous êtes sur le point d'envoyer une alerte d'urgence. Les services de secours seront notifiés et votre position sera partagée.
            </p>
            
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4 text-center">
              <span className="text-red-700 font-bold text-xl">{countdown}</span>
              <p className="text-red-600 text-sm mt-1">L'alerte sera envoyée automatiquement</p>
            </div>
            
            <div className="flex gap-3">
              <button 
                onClick={cancelAlert}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded-lg transition-colors"
              >
                Annuler
              </button>
              <button 
                onClick={() => {
                  setShowConfirmation(false);
                  setShowModal(true);
                  
                  // Reset after 3 seconds
                  setTimeout(() => {
                    setIsActive(false);
                    setShowModal(false);
                  }, 3000);
                }}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition-colors"
              >
                Confirmer maintenant
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
      
      {/* Success Modal */}
      {showModal && (
        <motion.div 
          className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div 
            className="bg-white rounded-xl p-6 max-w-md w-full text-center"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            <div className="w-20 h-20 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-4">
              <FaCheckCircle className="text-4xl text-green-600" />
            </div>
            <h3 className="text-2xl font-bold mb-2 text-gray-800">Alerte envoyée</h3>
            <p className="text-gray-600 mb-4">
              Votre alerte a été transmise aux services d'urgence. Restez où vous êtes, de l'aide est en route.
            </p>
            <div className="bg-blue-50 p-3 rounded-lg text-blue-800 text-sm">
              Votre position actuelle a été partagée : <br />
              <span className="font-medium">Liège, Belgique (50.6326° N, 5.5797° E)</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default SafetyAlertButton;
