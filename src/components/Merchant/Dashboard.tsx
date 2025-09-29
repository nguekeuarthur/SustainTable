import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Package, TrendingUp, DollarSign, Star, Clock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const MerchantDashboard: React.FC = () => {
  const { user } = useAuth();

  const stats = {
    activeOffers: 12,
    totalSales: 2456.80,
    itemsSold: 148,
    rating: 4.8,
  };

  const recentOrders = [
    { id: '1', customerName: 'Marie D.', items: 2, total: 8.50, status: 'ready' },
    { id: '2', customerName: 'Pierre L.', items: 1, total: 5.20, status: 'pending' },
    { id: '3', customerName: 'Sophie M.', items: 3, total: 12.30, status: 'completed' },
  ];

  const topProducts = [
    { name: 'Pain de campagne', sold: 45, revenue: 78.75 },
    { name: 'Croissants', sold: 32, revenue: 115.20 },
    { name: 'Sandwichs', sold: 28, revenue: 210.00 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* En-tête */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Tableau de bord - {user?.role === 'merchant' ? (user as any).businessName : 'Commerçant'}
        </h1>
        <p className="text-gray-600 mt-2">
          Gérez vos offres et suivez vos performances
        </p>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-r from-primary-500 to-primary-600 text-white p-6 rounded-xl">
          <div className="flex items-center space-x-3">
            <Package className="h-8 w-8" />
            <div>
              <p className="text-primary-100 text-sm">Offres actives</p>
              <p className="text-2xl font-bold">{stats.activeOffers}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-secondary-500 to-secondary-600 text-white p-6 rounded-xl">
          <div className="flex items-center space-x-3">
            <DollarSign className="h-8 w-8" />
            <div>
              <p className="text-secondary-100 text-sm">Ventes totales</p>
              <p className="text-2xl font-bold">{stats.totalSales.toFixed(2)} CHF</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-xl">
          <div className="flex items-center space-x-3">
            <TrendingUp className="h-8 w-8" />
            <div>
              <p className="text-green-100 text-sm">Articles vendus</p>
              <p className="text-2xl font-bold">{stats.itemsSold}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white p-6 rounded-xl">
          <div className="flex items-center space-x-3">
            <Star className="h-8 w-8" />
            <div>
              <p className="text-yellow-100 text-sm">Note moyenne</p>
              <p className="text-2xl font-bold">{stats.rating}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Actions rapides */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Link
          to="/merchant/offers/new"
          className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-md transition-shadow text-center"
        >
          <div className="bg-primary-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
            <Plus className="h-6 w-6 text-primary-600" />
          </div>
          <h3 className="font-medium text-gray-900">Nouvelle offre</h3>
          <p className="text-sm text-gray-600 mt-1">Créer une nouvelle offre</p>
        </Link>

        <Link
          to="/merchant/offers"
          className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-md transition-shadow text-center"
        >
          <div className="bg-secondary-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
            <Package className="h-6 w-6 text-secondary-600" />
          </div>
          <h3 className="font-medium text-gray-900">Mes offres</h3>
          <p className="text-sm text-gray-600 mt-1">Gérer mes offres</p>
        </Link>

        <Link
          to="/merchant/orders"
          className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-md transition-shadow text-center"
        >
          <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
            <Clock className="h-6 w-6 text-green-600" />
          </div>
          <h3 className="font-medium text-gray-900">Commandes</h3>
          <p className="text-sm text-gray-600 mt-1">Gérer les commandes</p>
        </Link>

        <Link
          to="/merchant/stats"
          className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-md transition-shadow text-center"
        >
          <div className="bg-yellow-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
            <TrendingUp className="h-6 w-6 text-yellow-600" />
          </div>
          <h3 className="font-medium text-gray-900">Statistiques</h3>
          <p className="text-sm text-gray-600 mt-1">Analyser les performances</p>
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
                  <h3 className="font-medium text-gray-900">{order.customerName}</h3>
                  <p className="text-sm text-gray-600">{order.items} article{order.items > 1 ? 's' : ''}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">{order.total.toFixed(2)} CHF</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    order.status === 'completed' 
                      ? 'bg-green-100 text-green-800'
                      : order.status === 'ready'
                      ? 'bg-secondary-100 text-secondary-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {order.status === 'completed' ? 'Terminé' : 
                     order.status === 'ready' ? 'Prêt' : 'En attente'}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <Link
            to="/merchant/orders"
            className="block mt-4 text-center text-primary-600 hover:text-primary-700 text-sm font-medium"
          >
            Voir toutes les commandes
          </Link>
        </div>

        {/* Produits les plus vendus */}
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Produits les plus vendus</h2>
          <div className="space-y-4">
            {topProducts.map((product, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-900">{product.name}</h3>
                  <p className="text-sm text-gray-600">{product.sold} vendus</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">{product.revenue.toFixed(2)} CHF</p>
                  <p className="text-sm text-gray-600">de revenus</p>
                </div>
              </div>
            ))}
          </div>
          <Link
            to="/merchant/stats"
            className="block mt-4 text-center text-primary-600 hover:text-primary-700 text-sm font-medium"
          >
            Voir les statistiques complètes
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MerchantDashboard;