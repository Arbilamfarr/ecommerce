import { Product, Category } from '@/types/product';

export const categories: Category[] = [
  {
    id: 'ustensiles',
    name: 'Ustensiles',
    description: 'Fouets, spatules, cuillères et autres outils essentiels',
    image: 'https://images.pexels.com/photos/4686864/pexels-photo-4686864.jpeg',
    subcategories: ['Fouets', 'Spatules', 'Cuillères', 'Pinceaux']
  },
  {
    id: 'moules',
    name: 'Moules',
    description: 'Moules à gâteaux, tartes, muffins et plus',
    image: 'https://images.pexels.com/photos/4686862/pexels-photo-4686862.jpeg',
    subcategories: ['Moules à gâteaux', 'Moules à tartes', 'Moules à muffins', 'Moules spéciaux']
  },
  {
    id: 'accessoires',
    name: 'Accessoires',
    description: 'Robots, balances, thermomètres et équipements',
    image: 'https://images.pexels.com/photos/4686861/pexels-photo-4686861.jpeg',
    subcategories: ['Robots', 'Balances', 'Thermomètres', 'Minuteurs']
  },
  {
    id: 'decoration',
    name: 'Décoration',
    description: 'Douilles, colorants, paillettes et décorations',
    image: 'https://images.pexels.com/photos/4686865/pexels-photo-4686865.jpeg',
    subcategories: ['Douilles', 'Colorants', 'Paillettes', 'Moules décoratifs']
  }
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Fouet professionnel en acier inoxydable',
    description: 'Fouet de qualité professionnelle avec manche ergonomique pour un battage optimal.',
    price: 24.99,
    originalPrice: 29.99,
    images: [
      'https://images.pexels.com/photos/4686864/pexels-photo-4686864.jpeg',
      'https://images.pexels.com/photos/4686863/pexels-photo-4686863.jpeg'
    ],
    category: 'ustensiles',
    subcategory: 'Fouets',
    inStock: true,
    featured: true,
    rating: 4.8,
    reviewCount: 127,
    specifications: {
      'Matière': 'Acier inoxydable',
      'Longueur': '30 cm',
      'Poids': '150g',
      'Garantie': '2 ans'
    }
  },
  {
    id: '2',
    name: 'Moule à gâteau rond antiadhésif',
    description: 'Moule rond de 24cm avec revêtement antiadhésif de qualité supérieure.',
    price: 19.99,
    images: [
      'https://images.pexels.com/photos/4686862/pexels-photo-4686862.jpeg'
    ],
    category: 'moules',
    subcategory: 'Moules à gâteaux',
    inStock: true,
    featured: true,
    rating: 4.6,
    reviewCount: 89,
    specifications: {
      'Diamètre': '24 cm',
      'Hauteur': '7 cm',
      'Matière': 'Aluminium antiadhésif',
      'Compatible': 'Four jusqu\'à 230°C'
    }
  },
  {
    id: '3',
    name: 'Balance de cuisine digitale',
    description: 'Balance précise jusqu\'à 5kg avec écran LCD et fonction tare.',
    price: 49.99,
    images: [
      'https://images.pexels.com/photos/4686861/pexels-photo-4686861.jpeg'
    ],
    category: 'accessoires',
    subcategory: 'Balances',
    inStock: true,
    featured: true,
    rating: 4.9,
    reviewCount: 203,
    specifications: {
      'Capacité': '5 kg',
      'Précision': '1 g',
      'Écran': 'LCD rétroéclairé',
      'Alimentation': '2 piles AAA'
    }
  },
  {
    id: '4',
    name: 'Set de douilles à pâtisserie',
    description: 'Coffret de 12 douilles inox avec adaptateur et poche réutilisable.',
    price: 34.99,
    images: [
      'https://images.pexels.com/photos/4686865/pexels-photo-4686865.jpeg'
    ],
    category: 'decoration',
    subcategory: 'Douilles',
    inStock: true,
    featured: false,
    rating: 4.7,
    reviewCount: 156,
    specifications: {
      'Nombre de douilles': '12',
      'Matière': 'Acier inoxydable',
      'Poche incluse': 'Oui',
      'Boîte de rangement': 'Incluse'
    }
  },
  {
    id: '5',
    name: 'Spatule en silicone résistante à la chaleur',
    description: 'Spatule flexible en silicone, résistante jusqu\'à 260°C.',
    price: 12.99,
    images: [
      'https://images.pexels.com/photos/4686864/pexels-photo-4686864.jpeg'
    ],
    category: 'ustensiles',
    subcategory: 'Spatules',
    inStock: true,
    featured: false,
    rating: 4.5,
    reviewCount: 67,
    specifications: {
      'Matière': 'Silicone alimentaire',
      'Résistance': 'Jusqu\'à 260°C',
      'Longueur': '27 cm',
      'Lavage': 'Lave-vaisselle'
    }
  },
  {
    id: '6',
    name: 'Thermomètre digital à sonde',
    description: 'Thermomètre de précision pour chocolat, sucre et autres préparations.',
    price: 28.99,
    images: [
      'https://images.pexels.com/photos/4686861/pexels-photo-4686861.jpeg'
    ],
    category: 'accessoires',
    subcategory: 'Thermomètres',
    inStock: true,
    featured: false,
    rating: 4.8,
    reviewCount: 94,
    specifications: {
      'Plage': '-50°C à +300°C',
      'Précision': '±1°C',
      'Sonde': '15 cm',
      'Écran': 'LCD avec rétroéclairage'
    }
  }
];