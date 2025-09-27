import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Users, TrendingDown, Heart, Star, MapPin, Globe, Coffee } from 'lucide-react';
import FoodTicker from '../Common/FoodTicker';
import '../../styles/home.css';
import logo from '../../../images/ST_Logo_principal_variante_2_bicolor.png';

const HomePage: React.FC = () => {
  const stats = [
    { label: 'Repas sauvés', value: '1,500+', icon: Heart },
    { label: 'Étudiants actifs', value: '800+', icon: Users },
    { label: 'Cantines partenaires', value: '5+', icon: Star },
    { label: 'kg CO₂ évités', value: '750+', icon: TrendingDown }
  ];

  const features = [
    {
      icon: MapPin,
      title: 'Sur votre campus',
      description: 'Localisez facilement les cantines universitaires participantes'
    },
    {
      icon: Heart,
      title: 'Prix réduits',
      description: 'Profitez de repas de qualité à prix avantageux pour les étudiants'
    },
    {
      icon: Coffee,
      title: 'Notifications',
      description: 'Recevez des alertes en temps réel pour les offres disponibles'
    },
    {
      icon: Globe,
      title: 'Impact positif',
      description: 'Participez à la réduction du gaspillage sur votre campus'
    }
  ];

  return (
    <div className="min-h-screen">
      <FoodTicker />
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 to-secondary-50 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/geneva-lake.jpg')] bg-cover bg-center opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="py-20 md:py-28 flex flex-col md:flex-row items-center justify-between">
            <div className="text-left md:w-1/2 mb-12 md:mb-0">
              <img src={logo} alt="SustainTable Logo" className="h-24 mb-8" />
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-50 text-primary-700 mb-6">
                <Leaf className="h-5 w-5 mr-2" />
                <span className="text-sm font-medium">Initiative soutenue par l'UNIGE</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6 leading-tight">
                Des repas de qualité à{' '}
                <span className="text-primary-700">prix réduits</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Plateforme de lutte contre le gaspillage alimentaire dans les campus universitaires. 
                Trouvez les invendus des cantines à prix avantageux.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/register"
                  className="bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors"
                >
                  Rejoignez-nous
                </Link>
                <Link
                  to="/concept"
                  className="bg-white text-primary-600 border border-primary-600 px-6 py-3 rounded-lg font-medium hover:bg-primary-50 transition-colors"
                >
                  En savoir plus
                </Link>
              </div>
            </div>
            <div className="md:w-1/2">
              <img
                src="/images/swiss-bread.jpg"
                alt="La réduction du gaspillage alimentaire "
                className="rounded-xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Statistiques */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-center mb-4">
                  <stat.icon className="h-8 w-8 text-secondary-600" />
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Caractéristiques */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif text-gray-900 mb-4">
              Une plateforme moderne et intelligente
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Solution innovante soutenue par l'Université de Genève et Swissuniversities
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="feature-card bg-gray-50 p-6 rounded-xl">
                <div className="flex items-center justify-center mb-4">
                  <feature.icon className="h-8 w-8 text-secondary-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appel à l'action */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-serif mb-6">
            Étudiants, rejoignez la communauté SustainTable
          </h2>
          <p className="text-lg text-primary-100 mb-8 max-w-2xl mx-auto">
            Économisez sur vos repas tout en contribuant à réduire le gaspillage sur votre campus.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center px-8 py-3 border-2 border-white rounded-lg text-lg font-medium hover:bg-white hover:text-primary-700 transition-colors"
          >
            Commencer maintenant
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;