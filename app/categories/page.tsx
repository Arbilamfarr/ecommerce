'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { categories, products } from '@/data/products';

export default function CategoriesPage() {
  const getCategoryProductCount = (categoryId: string) => {
    return products.filter(product => product.category === categoryId).length;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Nos Catégories
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explorez notre gamme complète d'outils professionnels pour pâtisserie et boulangerie
            </p>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((category) => (
            <Card key={category.id} className="card-hover overflow-hidden">
              <CardContent className="p-0">
                <div className="md:flex">
                  <div className="relative h-64 md:h-auto md:w-1/2">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-8 md:w-1/2 flex flex-col justify-center">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-2xl font-bold text-gray-900">
                        {category.name}
                      </h2>
                      <Badge variant="secondary">
                        {getCategoryProductCount(category.id)} produits
                      </Badge>
                    </div>
                    
                    <p className="text-gray-600 mb-6">
                      {category.description}
                    </p>
                    
                    <div className="mb-6">
                      <h3 className="font-semibold text-gray-900 mb-3">Sous-catégories :</h3>
                      <div className="flex flex-wrap gap-2">
                        {category.subcategories.map((subcategory) => (
                          <Badge key={subcategory} variant="outline">
                            {subcategory}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <Link 
                      href={`/boutique?category=${category.id}`}
                      className="inline-flex items-center text-primary font-medium hover:underline"
                    >
                      Voir les produits →
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="hero-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Besoin d'aide pour choisir ?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Notre équipe d'experts est là pour vous conseiller
          </p>
          <Link href="/contact">
            <button className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Nous contacter
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}