export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  shape: 'cube' | 'sphere' | 'torus' | 'octahedron' | 'dodecahedron' | 'icosahedron' | 'cone' | 'cylinder';
  color: string;
  emissive: string;
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: 'cosmic-cube',
    name: 'Cosmic Cube',
    description: 'A mesmerizing cube that pulses with cosmic energy. Perfect for anchoring interdimensional portals.',
    price: 299.99,
    shape: 'cube',
    color: '#6366f1',
    emissive: '#4f46e5',
    featured: true,
  },
  {
    id: 'plasma-sphere',
    name: 'Plasma Sphere',
    description: 'Harness the power of contained plasma in this perfectly smooth sphere. Warning: May cause static hair.',
    price: 449.99,
    shape: 'sphere',
    color: '#ec4899',
    emissive: '#db2777',
    featured: true,
  },
  {
    id: 'infinity-torus',
    name: 'Infinity Torus',
    description: 'A ring of infinite possibilities. Rumored to contain the secrets of the universe within its curves.',
    price: 599.99,
    shape: 'torus',
    color: '#14b8a6',
    emissive: '#0d9488',
    featured: true,
  },
  {
    id: 'quantum-octahedron',
    name: 'Quantum Octahedron',
    description: 'Eight faces of pure quantum energy. Exists in multiple states simultaneously until observed.',
    price: 349.99,
    shape: 'octahedron',
    color: '#f59e0b',
    emissive: '#d97706',
  },
  {
    id: 'sacred-dodecahedron',
    name: 'Sacred Dodecahedron',
    description: 'Twelve pentagonal faces embodying sacred geometry. Ancient civilizations used these for meditation.',
    price: 799.99,
    shape: 'dodecahedron',
    color: '#8b5cf6',
    emissive: '#7c3aed',
    featured: true,
  },
  {
    id: 'ethereal-icosahedron',
    name: 'Ethereal Icosahedron',
    description: 'Twenty triangular faces of pure ethereal light. The most complex of the Platonic solids.',
    price: 649.99,
    shape: 'icosahedron',
    color: '#06b6d4',
    emissive: '#0891b2',
  },
  {
    id: 'volcanic-cone',
    name: 'Volcanic Cone',
    description: 'Forged in the heart of a dying star. This cone radiates intense heat and majesty.',
    price: 399.99,
    shape: 'cone',
    color: '#ef4444',
    emissive: '#dc2626',
  },
  {
    id: 'crystal-cylinder',
    name: 'Crystal Cylinder',
    description: 'A perfectly formed cylinder of crystallized dreams. Excellent for storing memories.',
    price: 279.99,
    shape: 'cylinder',
    color: '#22c55e',
    emissive: '#16a34a',
  },
];
