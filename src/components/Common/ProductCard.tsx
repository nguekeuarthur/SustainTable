import React from 'react';
import { MapPin, Clock, AlertTriangle, ShoppingCart, Heart } from 'lucide-react';
import { Product } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const { user } = useAuth();
  const { addItem } = useCart();

  const hasAllergenConflict = () => {
    if (!user || user.role !== 'consumer') return false;
    const userAllergies = user.allergies || [];
    const userIntolerances = user.intolerances || [];
    return product.allergens.some(allergen => 
      userAllergies.includes(allergen) || userIntolerances.includes(allergen)
    );
  };

  const getTimeRemaining = () => {
    const now = new Date();
    const expiry = new Date(product.expiryDate);
    const diffHours = Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60));
    
    if (diffHours < 0) return 'Expiré';
    if (diffHours < 24) return `${diffHours}h restantes`;
    if (diffHours < 48) return 'Expire demain';
    return `${Math.ceil(diffHours / 24)} jours`;
  };

  const discountPercentage = Math.round(((product.originalPrice - product.discountedPrice) / product.originalPrice) * 100);

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(product);
    } else {
      addItem(product);
    }
  };

  const conflict = hasAllergenConflict();

  return (
    <div className={`bg-white rounded-xl shadow-sm border hover:shadow-md transition-shadow duration-200 overflow-hidden ${
      conflict ? 'opacity-50 pointer-events-none' : ''
    }`}>
      {/* Image */}
      <div className="relative h-48 bg-gray-200">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-100 to-secondary-100">
            <span className="text-gray-500 text-sm">Pas d'image</span>
          </div>
        )}
        
        {/* Badge réduction */}
        <div className="absolute top-2 left-2 bg-danger-500 text-white px-2 py-1 rounded-lg text-sm font-medium">
          -{discountPercentage}%
        </div>
        
        {/* Conflit allergène */}
        {conflict && (
          <div className="absolute top-2 right-2 bg-danger-500 text-white p-2 rounded-full">
            <AlertTriangle className="h-4 w-4" />
          </div>
        )}
        
        {/* Favoris */}
        <button className="absolute top-2 right-2 p-2 bg-white/80 rounded-full hover:bg-white transition-colors">
          <Heart className="h-4 w-4 text-gray-600" />
        </button>
      </div>

      {/* Contenu */}
      <div className="p-4">
        {/* En-tête */}
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-gray-900 line-clamp-2">{product.name}</h3>
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
            {product.category}
          </span>
        </div>

        {/* Commerçant */}
        <p className="text-sm text-gray-600 mb-2">{product.merchantName}</p>

        {/* Description */}
        <p className="text-sm text-gray-700 mb-3 line-clamp-2">{product.description}</p>

        {/* Localisation */}
        <div className="flex items-center space-x-1 text-xs text-gray-500 mb-2">
          <MapPin className="h-3 w-3" />
          <span>{product.location.address}</span>
        </div>

        {/* Temps restant */}
        <div className="flex items-center space-x-1 text-xs text-gray-500 mb-3">
          <Clock className="h-3 w-3" />
          <span>{getTimeRemaining()}</span>
        </div>

        {/* Allergènes */}
        {product.allergens.length > 0 && (
          <div className="mb-3">
            <div className="flex flex-wrap gap-1">
              {product.allergens.slice(0, 3).map((allergen) => (
                <span 
                  key={allergen}
                  className={`text-xs px-2 py-1 rounded-full ${
                    user && (user.allergies?.includes(allergen) || user.intolerances?.includes(allergen))
                      ? 'bg-danger-100 text-danger-800'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {allergen}
                </span>
              ))}
              {product.allergens.length > 3 && (
                <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600">
                  +{product.allergens.length - 3}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Prix et action */}
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-gray-900">
              {product.discountedPrice.toFixed(2)} CHF
            </span>
            <span className="text-sm text-gray-500 line-through">
              {product.originalPrice.toFixed(2)} CHF
            </span>
          </div>
          
          {user?.role === 'consumer' && !conflict && (
            <button
              onClick={handleAddToCart}
              className="bg-primary-600 text-white p-2 rounded-lg hover:bg-primary-700 transition-colors"
            >
              <ShoppingCart className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Quantité disponible */}
        <div className="mt-2 text-xs text-gray-500">
          {product.quantity} restant{product.quantity > 1 ? 's' : ''}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;