import React from 'react';
import { Handshake, Leaf, TrendingUp, Users, MapPin, Eye } from 'lucide-react';

const ConceptPage: React.FC = () => {
  const benefits = [
    {
      icon: TrendingUp,
      title: 'Pour les commerçants',
      description: 'Écoulez vos invendus au lieu de les jeter, augmentez votre visibilité et renforcez votre image durable.',
      color: 'secondary'
    },
    {
      icon: Users,
      title: 'Pour les consommateurs',
      description: 'Achetez des produits de qualité à prix réduits tout en découvrant de nouveaux commerçants de proximité.',
      color: 'primary'
    },
    {
      icon: Leaf,
      title: 'Pour la planète',
      description: 'Participez activement à la réduction du gaspillage alimentaire et à la préservation de l\'environnement.',
      color: 'green'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-secondary-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <Handshake className="h-16 w-16 text-primary-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
            Notre Concept
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Des solutions win-win à tous les niveaux
          </p>
        </div>
      </section>

      {/* Concilier écologie et économie */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Concilier l'écologie et l'économie
            </h2>
            <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
          </div>

          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
            <p className="mb-6">
              SustainTable permettra aux fournisseurs de proposer leurs éventuels invendus alimentaires 
              de manière sûre et efficace à travers une communauté. Ainsi, au lieu de subir des pertes 
              économiques en jetant leurs invendus, les commerçants actifs dans le domaine de l'alimentation 
              (producteurs, traiteurs, restaurateurs, etc.) pourront écouler leur stock via notre plateforme 
              tout en augmentant leur visibilité et leur durabilité.
            </p>
            
            <p className="mb-6">
              Ce dernier point est un facteur particulièrement important au jour d'aujourd'hui : les 
              consommateurs font de plus en plus attention à leurs choix de consommation dans tous les 
              domaines en privilégiant les solutions les plus durables possibles.
            </p>

            <p>
              Pour les consommateurs, SustainTable permettra des achats de denrées alimentaires à prix 
              réduits, tout en bénéficiant d'un service de géolocalisation pour éviter tout trajet superflu. 
              Enfin, le consommateur deviendra consomm'acteur en permettant au stock d'invendus d'éviter 
              le sort du gaspillage, mais aussi en découvrant de nouveaux commerçants alimentaires de proximité.
            </p>
          </div>
        </div>
      </section>

      {/* Bénéfices pour tous */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Des bénéfices pour tous
            </h2>
            <p className="text-xl text-gray-600">
              Une approche gagnant-gagnant pour tous les acteurs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className={`bg-${benefit.color}-100 w-16 h-16 rounded-full flex items-center justify-center mb-6`}>
                  <benefit.icon className={`h-8 w-8 text-${benefit.color}-600`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-16 bg-primary-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Notre Vision
          </h2>
          <p className="text-xl text-primary-100 leading-relaxed">
            Créer un écosystème durable où chaque acteur trouve son compte : 
            les commerçants valorisent leurs invendus, les consommateurs accèdent 
            à des produits de qualité à prix réduits, et ensemble nous contribuons 
            à la préservation de notre environnement.
          </p>
        </div>
      </section>
    </div>
  );
};

export default ConceptPage;