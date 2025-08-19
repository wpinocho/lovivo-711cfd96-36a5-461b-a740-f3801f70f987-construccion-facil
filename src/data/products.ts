import { Product, Category } from '../types/product';

export const categories: Category[] = [
  { id: 'cement', name: 'Cemento y Mortero', icon: 'Package' },
  { id: 'tools', name: 'Herramientas', icon: 'Wrench' },
  { id: 'paint', name: 'Pinturas', icon: 'Palette' },
  { id: 'electrical', name: 'Material Eléctrico', icon: 'Zap' },
  { id: 'plumbing', name: 'Fontanería', icon: 'Droplets' },
  { id: 'wood', name: 'Madera', icon: 'TreePine' },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Cemento Portland Tipo I - 50kg',
    description: 'Cemento de alta calidad para construcción general. Ideal para cimientos, columnas y losas.',
    price: 8.50,
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=300&fit=crop',
    category: 'cement',
    stock: 150,
    unit: 'saco',
    brand: 'Cemex',
    featured: true
  },
  {
    id: '2',
    name: 'Taladro Percutor 800W',
    description: 'Taladro percutor profesional con mandril de 13mm. Incluye maletín y brocas.',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400&h=300&fit=crop',
    category: 'tools',
    stock: 25,
    unit: 'unidad',
    brand: 'Bosch',
    featured: true
  },
  {
    id: '3',
    name: 'Pintura Látex Interior Blanco - 4L',
    description: 'Pintura látex lavable para interiores. Excelente cobertura y durabilidad.',
    price: 24.90,
    image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400&h=300&fit=crop',
    category: 'paint',
    stock: 80,
    unit: 'galón',
    brand: 'Sherwin Williams',
    featured: true
  },
  {
    id: '4',
    name: 'Cable Eléctrico 12 AWG - 100m',
    description: 'Cable eléctrico de cobre para instalaciones residenciales. Certificado.',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&h=300&fit=crop',
    category: 'electrical',
    stock: 60,
    unit: 'rollo',
    brand: 'Indeco'
  },
  {
    id: '5',
    name: 'Tubería PVC 4" x 6m',
    description: 'Tubería de PVC para desagüe. Resistente y duradera.',
    price: 12.50,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
    category: 'plumbing',
    stock: 120,
    unit: 'tubo',
    brand: 'Pavco'
  },
  {
    id: '6',
    name: 'Tablón de Pino 2"x8"x12pies',
    description: 'Madera de pino tratada para construcción. Ideal para estructuras.',
    price: 18.75,
    image: 'https://images.unsplash.com/photo-1419640303358-44f0d27f48e7?w=400&h=300&fit=crop',
    category: 'wood',
    stock: 200,
    unit: 'pieza',
    brand: 'Maderera Nacional'
  },
  {
    id: '7',
    name: 'Martillo de Carpintero 16oz',
    description: 'Martillo profesional con mango de fibra de vidrio. Antideslizante.',
    price: 15.99,
    image: 'https://images.unsplash.com/photo-1609205807107-e8ec2120f9de?w=400&h=300&fit=crop',
    category: 'tools',
    stock: 45,
    unit: 'unidad',
    brand: 'Stanley'
  },
  {
    id: '8',
    name: 'Mortero Premezclado - 40kg',
    description: 'Mortero listo para usar, solo agregar agua. Para mampostería.',
    price: 6.25,
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=300&fit=crop',
    category: 'cement',
    stock: 100,
    unit: 'saco',
    brand: 'Cemex'
  }
];