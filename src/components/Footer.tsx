import React from 'react';
import { motion } from 'framer-motion';
import { FaShieldAlt, FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer: React.FC = () => {
  const footerLinks = [
    {
      title: 'Application',
      links: ['Télécharger', 'Fonctionnalités', 'Premium', 'FAQ', 'Support']
    },
    {
      title: 'Légal',
      links: ['Conditions d\'utilisation', 'Politique de confidentialité', 'Mentions légales', 'Cookies']
    },
    {
      title: 'Entreprise',
      links: ['À propos', 'Équipe', 'Carrières', 'Contact', 'Presse']
    }
  ];

  const socialIcons = [
    { icon: <FaFacebook />, href: '#' },
    { icon: <FaTwitter />, href: '#' },
    { icon: <FaInstagram />, href: '#' },
    { icon: <FaLinkedin />, href: '#' }
  ];

  return (
    <footer className="bg-indigo-950 text-white">
      <div className="container mx-auto px-4 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Logo & Description */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center mb-4">
              <div className="flex items-center bg-cyan-500 rounded-full p-2 mr-2">
                <FaShieldAlt className="text-white text-xl" />
              </div>
              <span className="text-white font-bold text-xl">SafeUrban</span>
            </div>
            <p className="text-blue-200 mb-6">
              La solution de sécurité urbaine innovante qui vous accompagne au quotidien dans vos déplacements à Liège et ses environs.
            </p>
            <div className="flex space-x-4">
              {socialIcons.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="bg-white/10 hover:bg-cyan-500 w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((section, index) => (
            <div key={index} className="col-span-1">
              <h3 className="text-lg font-bold mb-4 text-cyan-300">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <motion.a 
                      href="#" 
                      className="text-blue-200 hover:text-white transition-colors"
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="border-t border-blue-900 pt-8 pb-6">
          <div className="max-w-xl mx-auto">
            <h3 className="text-center text-lg font-bold mb-4">Restez informé des nouvelles fonctionnalités</h3>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-grow px-4 py-3 rounded-lg bg-blue-900/50 text-white border border-blue-800 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
              <motion.button
                className="bg-cyan-500 hover:bg-cyan-600 text-white font-medium py-3 px-6 rounded-lg transition-colors"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                S'abonner
              </motion.button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-blue-900 mt-6 pt-6 text-center text-blue-300">
          <p>© {new Date().getFullYear()} SafeUrban. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
