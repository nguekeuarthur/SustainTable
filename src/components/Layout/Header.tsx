import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, MapPin, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import logo from '../../../images/ST_Logo_principal_variante_2_bicolor.png';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const { getTotalItems } = useCart();
  const location = useLocation();

  const isConsumerPath = location.pathname.startsWith('/consumer');
  const isMerchantPath = location.pathname.startsWith('/merchant');

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img src={logo} alt="SustainTable Logo" className="h-8" />
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {!user && (
              <>
                <Link to="/concept" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Concept
                </Link>
                <Link to="/history" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Notre Histoire
                </Link>
                <Link to="/donation" className="text-primary-600 hover:text-primary-700 font-medium transition-colors">
                  Faire un don
                </Link>
              </>
            )}
            
            {user?.role === 'consumer' && (
              <>
                <Link to="/consumer/dashboard" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Tableau de bord
                </Link>
                <Link to="/consumer/offers" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Offres
                </Link>
                <Link to="/consumer/impact" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Mon impact
                </Link>
              </>
            )}
            
            {user?.role === 'merchant' && (
              <>
                <Link to="/merchant/dashboard" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Tableau de bord
                </Link>
                <Link to="/merchant/offers" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Mes offres
                </Link>
                <Link to="/merchant/stats" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Statistiques
                </Link>
              </>
            )}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                {user.role === 'consumer' && (
                  <Link
                    to="/consumer/cart"
                    className="relative p-2 text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    <ShoppingCart className="h-6 w-6" />
                    {getTotalItems() > 0 && (
                      <span className="absolute -top-1 -right-1 bg-primary-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                        {getTotalItems()}
                      </span>
                    )}
                  </Link>
                )}
                
                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-1">
                    <User className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-700">{user.name}</span>
                  </div>
                  
                  {user.role === 'consumer' && (
                    <div className="flex items-center space-x-1 text-xs text-gray-500">
                      <MapPin className="h-3 w-3" />
                      <span>Consommateur</span>
                    </div>
                  )}
                  
                  {user.role === 'merchant' && (
                    <div className="flex items-center space-x-1 text-xs text-gray-500">
                      <MapPin className="h-3 w-3" />
                      <span>Commerçant</span>
                    </div>
                  )}
                </div>
                
                <button
                  onClick={logout}
                  className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
                  title="Se déconnecter"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  to="/login"
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Connexion
                </Link>
                <Link
                  to="/register"
                  className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Inscription
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;