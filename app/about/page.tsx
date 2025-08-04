'use client';

import Image from 'next/image';
import { Award, Users, Truck, Shield } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function AboutPage() {
  const values = [
    {
      icon: Award,
      title: 'Qualité Premium',
      description: 'Nous sélectionnons uniquement les meilleurs outils, testés par nos experts.'
    },
    {
      icon: Users,
      title: 'Service Client',
      description: 'Une équipe dédiée pour vous conseiller et vous accompagner dans vos projets.'
    },
    {
      icon: Truck,
      title: 'Livraison Rapide',
      description: 'Expédition sous 24h et livraison gratuite dès 50€ d\'achat.'
    },
    {
      icon: Shield,
      title: 'Garantie Étendue',
      description: 'Tous nos produits sont garantis 2 ans minimum pour votre tranquillité.'
    }
  ];

  const team = [
    {
      name: 'Marie Dubois',
      role: 'Fondatrice & CEO',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
      description: 'Pâtissière de formation, Marie a créé La Pâtisserie Dorée pour partager sa passion des beaux outils.'
    },
    {
      name: 'Pierre Martin',
      role: 'Chef des Achats',
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
      description: 'Expert en équipements professionnels, Pierre sélectionne chaque produit avec le plus grand soin.'
    },
    {
      name: 'Sophie Bernard',
      role: 'Responsable Qualité',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg',
      description: 'Sophie s\'assure que chaque produit répond à nos standards de qualité les plus élevés.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="hero-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Notre Histoire
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
              Depuis 2020, nous accompagnons les passionnés de pâtisserie avec des outils d'exception
            </p>
          </div>
        </div>
      </div>

      {/* Story Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Une passion devenue entreprise
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Tout a commencé dans la cuisine de Marie, notre fondatrice. Pâtissière passionnée, 
                elle était constamment frustrée par la qualité des outils disponibles sur le marché. 
                Trop souvent, les ustensiles se cassaient, les moules se déformaient, et les balances 
                manquaient de précision.
              </p>
              <p>
                C'est ainsi qu'est née l'idée de La Pâtisserie Dorée : créer une boutique spécialisée 
                qui ne proposerait que des outils de qualité professionnelle, testés et approuvés par 
                de vrais experts en pâtisserie.
              </p>
              <p>
                Aujourd'hui, nous sommes fiers de compter plus de 5000 clients satisfaits, des amateurs 
                passionnés aux chefs pâtissiers les plus exigeants. Notre mission reste la même : 
                vous offrir les meilleurs outils pour sublimer vos créations.
              </p>
            </div>
          </div>
          <div className="relative h-96 rounded-lg overflow-hidden">
            <Image
              src="https://images.pexels.com/photos/4686864/pexels-photo-4686864.jpeg"
              alt="Notre atelier"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Nos Valeurs
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Ce qui nous guide au quotidien dans notre mission
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center card-hover">
                <CardContent className="p-8">
                  <value.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Notre Équipe
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Des experts passionnés à votre service
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {team.map((member, index) => (
              <Card key={index} className="text-center card-hover">
                <CardContent className="p-8">
                  <div className="relative w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-primary font-medium mb-4">
                    {member.role}
                  </p>
                  <p className="text-gray-600">
                    {member.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">5000+</div>
              <div className="text-gray-600">Clients satisfaits</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">200+</div>
              <div className="text-gray-600">Produits en stock</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">4.8/5</div>
              <div className="text-gray-600">Note moyenne</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">24h</div>
              <div className="text-gray-600">Expédition rapide</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="hero-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Rejoignez notre communauté
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Découvrez pourquoi tant de passionnés nous font confiance
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/boutique"
              className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Découvrir nos produits
            </a>
            <a
              href="/contact"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors"
            >
              Nous contacter
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}