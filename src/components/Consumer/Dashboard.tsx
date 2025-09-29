import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, MapPin, Heart, TrendingUp, Bell, Star } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

const ConsumerDashboard: React.FC = () => {
  const { user } = useAuth();
  const { getTotalItems } = useCart();

  const recentOrders = [
    { id: '1', merchantName: 'Boulangerie Martin', items: 2, total: 8.50, status: 'completed' },
    { id: '2', merchantName: 'Épicerie Bio+', items: 1, total: 5.20, status: 'ready' },
  ];

  const favoriteStores = [
    { id: '1', name: 'Boulangerie Martin', rating: 4.8, category: 'Boulangerie' },
    { id: '2', name: 'Épicerie Bio+', rating: 4.5, category: 'Épicerie' },
  ];

  const stats = {
    mealsSaved: 23,
    co2Saved: 12.5,
    moneySaved: 156.80,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* En-tête */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Bonjour, {user?.name} 👋
        </h1>
        <p className="text-gray-600 mt-2">
          Voici votre tableau de bord consommateur
        </p>
      </div>

      {/* Statistiques d'impact */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-r from-primary-500 to-primary-600 text-white p-6 rounded-xl">
          <div className="flex items-center space-x-3">
            <ShoppingBag className="h-8 w-8" />
            <div>
              <p className="text-primary-100 text-sm">Repas sauvés</p>
              <p className="text-2xl font-bold">{stats.mealsSaved}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-secondary-500 to-secondary-600 text-white p-6 rounded-xl">
          <div className="flex items-center space-x-3">
            <TrendingUp className="h-8 w-8" />
            <div>
              <p className="text-secondary-100 text-sm">CO₂ évité</p>
              <p className="text-2xl font-bold">{stats.co2Saved} kg</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-primary-600 to-secondary-500 text-white p-6 rounded-xl">
          <div className="flex items-center space-x-3">
            <Star className="h-8 w-8" />
            <div>
              <p className="text-gray-100 text-sm">Économies</p>
              <p className="text-2xl font-bold">{stats.moneySaved.toFixed(2)} CHF</p>
            </div>
          </div>
        </div>
      </div>

      {/* Actions rapides */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Link
          to="/consumer/offers"
          className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-md transition-shadow text-center"
        >
          <div className="bg-primary-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
            <ShoppingBag className="h-6 w-6 text-primary-600" />
          </div>
          <h3 className="font-medium text-gray-900">Parcourir les offres</h3>
          <p className="text-sm text-gray-600 mt-1">Découvrir les invendus</p>
        </Link>

        <Link
          to="/consumer/cart"
          className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-md transition-shadow text-center"
        >
          <div className="bg-secondary-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
            <ShoppingBag className="h-6 w-6 text-secondary-600" />
          </div>
          <h3 className="font-medium text-gray-900">Mon panier</h3>
          <p className="text-sm text-gray-600 mt-1">{getTotalItems()} article{getTotalItems() > 1 ? 's' : ''}</p>
        </Link>

        <Link
          to="/consumer/favorites"
          className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-md transition-shadow text-center"
        >
          <div className="bg-danger-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
            <Heart className="h-6 w-6 text-danger-600" />
          </div>
          <h3 className="font-medium text-gray-900">Mes favoris</h3>
          <p className="text-sm text-gray-600 mt-1">Commerçants préférés</p>
        </Link>

        <Link
          to="/consumer/profile"
          className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-md transition-shadow text-center"
        >
          <div className="bg-gray-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
            <Bell className="h-6 w-6 text-gray-600" />
          </div>
          <h3 className="font-medium text-gray-900">Notifications</h3>
          <p className="text-sm text-gray-600 mt-1">Gérer mes alertes</p>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Commandes récentes */}
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Commandes récentes</h2>
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-900">{order.merchantName}</h3>
                  <p className="text-sm text-gray-600">{order.items} article{order.items > 1 ? 's' : ''}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">{order.total.toFixed(2)} CHF</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    order.status === 'completed' 
                      ? 'bg-primary-100 text-primary-800'
                      : 'bg-secondary-100 text-secondary-800'
                  }`}>
                    {order.status === 'completed' ? 'Terminé' : 'Prêt'}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <Link
            to="/consumer/orders"
            className="block mt-4 text-center text-primary-600 hover:text-primary-700 text-sm font-medium"
          >
            Voir toutes les commandes
          </Link>
        </div>

        {/* Commerçants favoris */}
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Mes commerçants favoris</h2>
          <div className="space-y-4">
            {favoriteStores.map((store) => (
              <div key={store.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-900">{store.name}</h3>
                  <p className="text-sm text-gray-600">{store.category}</p>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-medium text-gray-900">{store.rating}</span>
                </div>
              </div>
            ))}
          </div>
          <Link
            to="/consumer/favorites"
            className="block mt-4 text-center text-primary-600 hover:text-primary-700 text-sm font-medium"
          >
            Voir tous mes favoris
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ConsumerDashboard;