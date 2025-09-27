import React, { useState } from 'react';
import { Search, Filter, MapPin, SlidersHorizontal } from 'lucide-react';
import ProductCard from '../Common/ProductCard';
import { Product } from '../../types';

const OffersList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('proximity');
  const [showFilters, setShowFilters] = useState(false);

  // Mock data - dans une vraie app, cela viendrait d'une API
  const mockProducts: Product[] = [
    {
      id: '1',
      merchantId: '2',
      merchantName: 'Boulangerie Martin',
      name: 'Pain de campagne',
      description: 'Pain artisanal de campagne au levain, cuit ce matin',
      originalPrice: 3.50,
      discountedPrice: 1.75,
      quantity: 3,
      ingredients: ['Farine', 'Eau', 'Levain', 'Sel'],
      allergens: ['gluten'],
      imageUrl: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=400',
      expiryDate: new Date(Date.now() + 18 * 60 * 60 * 1000), // 18h
      location: {
        lat: 48.8566,
        lng: 2.3522,
        address: '15 Rue de la Paix, Paris'
      },
      category: 'bakery',
      available: true,
      createdAt: new Date(),
    },
    {
      id: '2',
      merchantId: '2',
      merchantName: 'Boulangerie Martin',
      name: 'Croissants',
      description: 'Croissants au beurre fraîchement cuits',
      originalPrice: 7.20,
      discountedPrice: 3.60,
      quantity: 6,
      ingredients: ['Farine', 'Beurre', 'Œufs', 'Lait'],
      allergens: ['gluten', 'eggs', 'lactose'],
      imageUrl: 'https://images.pexels.com/photos/2135/food-france-morning-breakfast.jpg?auto=compress&cs=tinysrgb&w=400',
      expiryDate: new Date(Date.now() + 12 * 60 * 60 * 1000), // 12h
      location: {
        lat: 48.8566,
        lng: 2.3522,
        address: '15 Rue de la Paix, Paris'
      },
      category: 'bakery',
      available: true,
      createdAt: new Date(),
    },
    {
      id: '3',
      merchantId: '3',
      merchantName: 'Épicerie Bio+',
      name: 'Légumes de saison',
      description: 'Assortiment de légumes bio de saison',
      originalPrice: 12.00,
      discountedPrice: 6.00,
      quantity: 2,
      ingredients: ['Carottes', 'Courgettes', 'Tomates', 'Radis'],
      allergens: [],
      imageUrl: 'https://images.pexels.com/photos/1300972/pexels-photo-1300972.jpeg?auto=compress&cs=tinysrgb&w=400',
      expiryDate: new Date(Date.now() + 48 * 60 * 60 * 1000), // 48h
      location: {
        lat: 48.8567,
        lng: 2.3523,
        address: '23 Avenue des Champs, Paris'
      },
      category: 'vegetables',
      available: true,
      createdAt: new Date(),
    },
    {
      id: '4',
      merchantId: '4',
      merchantName: 'Restaurant Le Petit Gourmet',
      name: 'Plats préparés',
      description: 'Assortiment de plats préparés maison',
      originalPrice: 15.00,
      discountedPrice: 7.50,
      quantity: 4,
      ingredients: ['Poulet', 'Légumes', 'Riz', 'Épices'],
      allergens: ['gluten'],
      imageUrl: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
      expiryDate: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24h
      location: {
        lat: 48.8568,
        lng: 2.3524,
        address: '45 Rue du Faubourg, Paris'
      },
      category: 'prepared',
      available: true,
      createdAt: new Date(),
    },
  ];

  const categories = [
    { value: 'all', label: 'Toutes catégories' },
    { value: 'bakery', label: 'Boulangerie' },
    { value: 'vegetables', label: 'Légumes' },
    { value: 'prepared', label: 'Plats préparés' },
    { value: 'dairy', label: 'Produits laitiers' },
    { value: 'meat', label: 'Viande' },
  ];

  const sortOptions = [
    { value: 'proximity', label: 'Proximité' },
    { value: 'price', label: 'Prix croissant' },
    { value: 'discount', label: 'Réduction' },
    { value: 'expiry', label: 'Expire bientôt' },
  ];

  const filteredProducts = mockProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.merchantName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* En-tête */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Offres disponibles
        </h1>
        <p className="text-gray-600">
          Découvrez les invendus près de chez vous et participez à la lutte contre le gaspillage
        </p>
      </div>

      {/* Filtres et recherche */}
      <div className="bg-white p-6 rounded-xl shadow-sm border mb-8">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Recherche */}
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Rechercher un produit ou un commerçant..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          {/* Catégorie */}
          <div className="lg:w-64">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>

          {/* Tri */}
          <div className="lg:w-48">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Bouton filtres avancés */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <SlidersHorizontal className="h-5 w-5" />
            <span>Filtres</span>
          </button>
        </div>

        {/* Filtres avancés */}
        {showFilters && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Distance maximale
                </label>
                <select className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                  <option value="1">1 km</option>
                  <option value="5">5 km</option>
                  <option value="10">10 km</option>
                  <option value="20">20 km</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Prix maximum
                </label>
                <input
                  type="range"
                  min="0"
                  max="50"
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Expire dans
                </label>
                <select className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                  <option value="">Peu importe</option>
                  <option value="6">6 heures</option>
                  <option value="12">12 heures</option>
                  <option value="24">24 heures</option>
                  <option value="48">48 heures</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Résultats */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">
          {filteredProducts.length} offre{filteredProducts.length > 1 ? 's' : ''} trouvée{filteredProducts.length > 1 ? 's' : ''}
        </h2>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <MapPin className="h-4 w-4" />
          <span>Paris, France</span>
        </div>
      </div>

      {/* Grille des produits */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Message si aucun résultat */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <div className="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Aucune offre trouvée
          </h3>
          <p className="text-gray-600">
            Essayez de modifier vos critères de recherche ou revenez plus tard.
          </p>
        </div>
      )}
    </div>
  );
};

export default OffersList;