import React from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkedAlt, FaBell, FaRoute } from 'react-icons/fa';

interface FeatureCardProps {
  title: string;
  description: string;
  iconType: 'map' | 'alert' | 'route';
  delay?: number;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ title, description, iconType, delay = 0 }) => {
  const getIcon = () => {
    switch (iconType) {
      case 'map':
        return <FaMapMarkedAlt className="text-3xl text-cyan-500" />;
      case 'alert':
        return <FaBell className="text-3xl text-cyan-500" />;
      case 'route':
        return <FaRoute className="text-3xl text-cyan-500" />;
      default:
        return null;
    }
  };

  return (
    <motion.div
      className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -5 }}
    >
      <div className="bg-blue-50 rounded-full w-16 h-16 flex items-center justify-center mb-6">
        {getIcon()}
      </div>
      <h3 className="text-xl font-bold mb-3 text-indigo-900">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  );
};

export default FeatureCard;
