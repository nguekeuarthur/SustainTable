import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin } from 'lucide-react';
import logo from '../../../images/ST_Logo_principal_variante_2_bicolor.png';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo et description */}
          <div className="col-span-1 md:col-span-2">
            <div className="mb-4">
              <img src={logo} alt="SustainTable Logo" className="h-8 brightness-150" />
            </div>
            <p className="text-gray-400 mb-4">
              Plateforme de mise en relation entre commerçants et consommateurs pour réduire 
              le gaspillage alimentaire tout en respectant vos restrictions alimentaires.
            </p>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <Mail className="h-4 w-4" />
              <span>contact@sustaintable.fr</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Navigation</h3>
            <div className="space-y-2">
              <Link to="/about" className="block text-gray-400 hover:text-white transition-colors">
                À propos
              </Link>
              <Link to="/how-it-works" className="block text-gray-400 hover:text-white transition-colors">
                Comment ça marche
              </Link>
              <Link to="/contact" className="block text-gray-400 hover:text-white transition-colors">
                Contact
              </Link>
              <Link to="/faq" className="block text-gray-400 hover:text-white transition-colors">
                FAQ
              </Link>
            </div>
          </div>

          {/* Légal */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Légal</h3>
            <div className="space-y-2">
              <Link to="/privacy" className="block text-gray-400 hover:text-white transition-colors">
                Politique de confidentialité
              </Link>
              <Link to="/terms" className="block text-gray-400 hover:text-white transition-colors">
                Conditions d'utilisation
              </Link>
              <Link to="/cookies" className="block text-gray-400 hover:text-white transition-colors">
                Gestion des cookies
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 SustainTable. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;