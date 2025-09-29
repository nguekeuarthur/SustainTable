import React from 'react';

const DonationPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-secondary-50 to-primary-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
            Faire un don
          </h1>
          <p className="text-xl text-gray-600">
            Soutenez notre mission contre le gaspillage alimentaire
          </p>
        </div>
      </section>

      {/* Contenu principal */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 text-center mb-8">
                Si vous souhaitez faire une donation à l'association SustainTable afin de nous aider dans la lutte contre le gaspillage alimentaire, vous pouvez faire un virement sur notre compte bancaire Suisse ci-dessous.
              </p>

              <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <div className="space-y-4">
                  <div className="flex flex-col space-y-1">
                    <span className="text-sm text-gray-500">IBAN</span>
                    <span className="font-mono text-lg">CH93 8080 8006 2366 1925 0</span>
                  </div>
                  <div className="flex flex-col space-y-1">
                    <span className="text-sm text-gray-500">ID (n° Compte)</span>
                    <span className="font-mono text-lg">80808</span>
                  </div>
                  <div className="flex flex-col space-y-1">
                    <span className="text-sm text-gray-500">SWIFT-BIC</span>
                    <span className="font-mono text-lg">RAIFCH22</span>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <p className="text-primary-600 font-semibold text-lg">
                  Merci d'avance pour votre soutien !
                </p>
              </div>
            </div>
          </div>

          {/* Section complémentaire */}
          <div className="mt-12 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              À quoi servent vos dons ?
            </h2>
            <div className="grid md:grid-cols-3 gap-8 mt-8">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="text-primary-600 font-semibold mb-2">Développement</div>
                <p className="text-gray-600">
                  Amélioration continue de la plateforme pour mieux servir la communauté universitaire
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="text-primary-600 font-semibold mb-2">Sensibilisation</div>
                <p className="text-gray-600">
                  Organisation d'événements et campagnes de sensibilisation sur les campus
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="text-primary-600 font-semibold mb-2">Innovation</div>
                <p className="text-gray-600">
                  Recherche et développement de nouvelles solutions contre le gaspillage
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DonationPage;