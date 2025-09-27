import React from 'react';

const FoodTicker: React.FC = () => {
  const foodItems = [
    'PAIN',
    'PÂTISSERIES', 
    'PRODUITS D\'ÉPICERIE',
    'SANDWICHES',
    'SUSHIS',
    'SMOOTHIES',
    'PIZZAS',
    'MUFFINS',
    'BURGERS',
    'POKE',
    'BURRITO',
    'DONUTS',
    'SALADES',
    'SOUPES',
    'QUICHES',
    'CROISSANTS',
    'BAGELS',
    'WRAPS'
  ];

  return (
    <div className="overflow-hidden bg-primary-600 py-4">
      <div className="relative">
        <div className="animate-scroll flex whitespace-nowrap">
          {/* Premier set d'items */}
          <div className="flex items-center space-x-8 px-4">
            {foodItems.map((item, index) => (
              <span
                key={`first-${index}`}
                className="text-white font-bold text-lg tracking-wider"
              >
                {item}
              </span>
            ))}
          </div>
          {/* Deuxième set pour la continuité */}
          <div className="flex items-center space-x-8 px-4">
            {foodItems.map((item, index) => (
              <span
                key={`second-${index}`}
                className="text-white font-bold text-lg tracking-wider"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodTicker;