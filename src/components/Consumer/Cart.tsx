import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Minus, Plus, Trash2, ArrowLeft } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const Cart: React.FC = () => {
  const { items, updateQuantity, removeItem, getTotalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <div className="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
            <ShoppingCart className="h-8 w-8 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Votre panier est vide
          </h2>
          <p className="text-gray-600 mb-6">
            Découvrez les offres disponibles et participez à la lutte contre le gaspillage
          </p>
          <Link
            to="/consumer/offers"
            className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors"
          >
            Voir les offres
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* En-tête */}
      <div className="mb-8">
        <Link
          to="/consumer/offers"
          className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Retour aux offres</span>
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">
          Mon panier
        </h1>
        <p className="text-gray-600 mt-2">
          {items.length} article{items.length > 1 ? 's' : ''} dans votre panier
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Articles du panier */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item.product.id} className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-start space-x-4">
                {/* Image */}
                <div className="w-24 h-24 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                  {item.product.imageUrl ? (
                    <img
                      src={item.product.imageUrl}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-100 to-secondary-100">
                      <span className="text-gray-500 text-xs">Pas d'image</span>
                    </div>
                  )}
                </div>

                {/* Informations */}
                <div className="flex-grow">
                  <h3 className="font-semibold text-gray-900">{item.product.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{item.product.merchantName}</p>
                  <p className="text-sm text-gray-700 mb-3">{item.product.description}</p>
                  
                  {/* Allergènes */}
                  {item.product.allergens.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-3">
                      {item.product.allergens.map((allergen) => (
                        <span
                          key={allergen}
                          className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600"
                        >
                          {allergen}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Prix */}
                  <div className="flex items-center space-x-2 mb-4">
                    <span className="text-lg font-bold text-gray-900">
                      {item.product.discountedPrice.toFixed(2)}€
                    </span>
                    <span className="text-sm text-gray-500 line-through">
                      {item.product.originalPrice.toFixed(2)}€
                    </span>
                  </div>

                  {/* Contrôles quantité */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="p-1 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        disabled={item.quantity >= item.product.quantity}
                        className="p-1 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="p-2 text-danger-600 hover:bg-danger-50 rounded-full transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Résumé de commande */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-xl shadow-sm border sticky top-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Résumé de commande
            </h2>

            <div className="space-y-3 mb-6">
              {items.map((item) => (
                <div key={item.product.id} className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    {item.product.name} x{item.quantity}
                  </span>
                  <span className="font-medium">
                    {(item.product.discountedPrice * item.quantity).toFixed(2)} CHF
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 mb-6">
              <div className="flex justify-between items-center text-lg font-semibold">
                <span>Total</span>
                <span className="text-primary-600">{getTotalPrice().toFixed(2)} CHF</span>
              </div>
            </div>

            <div className="space-y-3">
              <button className="w-full bg-primary-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-primary-700 transition-colors">
                Commander
              </button>
              <button
                onClick={clearCart}
                className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors"
              >
                Vider le panier
              </button>
            </div>

            {/* Informations de livraison */}
            <div className="mt-6 p-4 bg-primary-50 rounded-lg">
              <h3 className="font-medium text-primary-900 mb-2">
                Retrait en magasin
              </h3>
              <p className="text-sm text-primary-700">
                Vous pourrez récupérer votre commande directement chez les commerçants concernés.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;