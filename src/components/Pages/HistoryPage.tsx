import React from 'react';
import { Calendar, Award, Users, Target, GraduationCap, School } from 'lucide-react';
import alexandra from '../../../images/Alexandra Christin.jpg';
import patrick from '../../../images/Patrick Rieder.jpg';
import swissuniversities from '../../../images/Swissuniversities.jpg';

const HistoryPage: React.FC = () => {
  const timeline = [
    {
      year: '2018',
      title: 'Naissance à l\'UniGE',
      description: 'Projet étudiant visant à réduire le gaspillage dans les cantines universitaires',
      icon: GraduationCap
    },
    {
      year: '2019',
      title: 'Version WordPress initiale',
      description: 'Première plateforme connectant cantines et étudiants pour les invendus',
      icon: School
    },
    {
      year: '2019',
      title: 'Soutien U-Change',
      description: 'Reconnaissance et soutien financier de Swissuniversities pour développer le projet',
      icon: Award
    },
    {
      year: '2023',
      title: 'Nouvelle plateforme',
      description: 'Développement d\'une version moderne en React pour mieux servir la communauté universitaire',
      icon: Target
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-secondary-50 to-primary-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <Calendar className="h-16 w-16 text-secondary-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
            Notre Histoire
          </h1>
          <p className="text-xl text-gray-600">
            L'évolution de notre mission contre le gaspillage alimentaire dans les campus
          </p>
        </div>
      </section>

      {/* Histoire principale */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-secondary-50 to-primary-50 p-8 rounded-2xl mb-12">
            <div className="prose prose-lg max-w-none text-gray-700">
              <div className="mb-8">
                <img 
                  src={swissuniversities} 
                  alt="Soutenu par Swissuniversities" 
                  className="w-full max-w-xl mx-auto rounded-xl shadow-lg"
                />
              </div>
              <p className="text-lg leading-relaxed mb-6">
                <strong>SustainTable est née en 2018 à l'Université de Genève</strong>, d'une volonté 
                de lutter contre le gaspillage alimentaire dans les campus universitaires.
              </p>
              
              <p className="leading-relaxed mb-6">
                La première version de la plateforme, basée sur WordPress, a permis aux cantines 
                universitaires de proposer leurs invendus à prix réduits aux étudiants.
              </p>
              
              <p className="leading-relaxed">
                En 2019, le projet a reçu le soutien du programme <strong>U-Change</strong> de 
                Swissuniversities, permettant son développement et son expansion. Aujourd'hui, 
                nous développons une nouvelle version moderne et évolutive de la plateforme.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Chronologie de notre parcours
            </h2>
            <div className="w-24 h-1 bg-secondary-600 mx-auto"></div>
          </div>

          <div className="space-y-8">
            {timeline.map((event, index) => (
              <div key={index} className="flex items-start space-x-6">
                <div className="flex-shrink-0">
                  <div className="bg-secondary-100 w-16 h-16 rounded-full flex items-center justify-center">
                    <event.icon className="h-8 w-8 text-secondary-600" />
                  </div>
                </div>
                <div className="flex-grow bg-white p-6 rounded-xl shadow-sm">
                  <div className="flex items-center space-x-3 mb-3">
                    <span className="bg-secondary-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {event.year}
                    </span>
                    <h3 className="text-xl font-semibold text-gray-900">{event.title}</h3>
                  </div>
                  <p className="text-gray-600">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Équipe fondatrice */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Équipe fondatrice
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <div className="bg-gray-50 p-6 rounded-xl">
              <img 
                src={alexandra} 
                alt="Alexandra Christin" 
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-lg font-semibold text-gray-900">Alexandra</h3>
              <p className="text-gray-600 mb-2">Co-fondatrice</p>
              <a 
                href="mailto:alexandra@sustaintable.ch"
                className="text-secondary-600 hover:text-secondary-700"
              >
                alexandra@sustaintable.ch
              </a>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl">
              <img 
                src={patrick} 
                alt="Patrick Rieder" 
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-lg font-semibold text-gray-900">Patrick</h3>
              <p className="text-gray-600 mb-2">Co-fondateur</p>
              <a 
                href="mailto:patrick@sustaintable.ch"
                className="text-secondary-600 hover:text-secondary-700"
              >
                patrick@sustaintable.ch
              </a>
            </div>
          </div>
          
          <div className="mt-12 space-y-4">
            <p className="text-lg text-gray-700">
              Souhaitez-vous nous poser une question ? N'hésitez pas a nous contacter par e-mail sur{' '}
              <a 
                href="mailto:contact@sustaintable.ch"
                className="text-secondary-600 hover:text-secondary-700"
              >
                contact@sustaintable.ch
              </a>
            </p>
            <p className="text-gray-600">
              Siège de l'Association SustainTable : Genève, Suisse
            </p>
          </div>
        </div>
      </section>

      {/* Mission continue */}
      <section className="py-16 bg-gradient-to-r from-secondary-600 to-primary-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Notre mission continue
          </h2>
          <p className="text-xl text-gray-100 leading-relaxed">
            Depuis nos débuts, nous restons fidèles à notre mission : 
            lutter activement contre le gaspillage alimentaire en créant 
            des solutions innovantes et durables pour tous.
          </p>
        </div>
      </section>
    </div>
  );
};

export default HistoryPage;