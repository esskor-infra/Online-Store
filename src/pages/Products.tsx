import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProductCard } from '../components/ui/ProductCard';
import { products } from '../data/products';
import type { Product } from '../data/products';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name';
type FilterOption = 'all' | Product['shape'];

export function Products() {
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [filterBy, setFilterBy] = useState<FilterOption>('all');

  const shapes: FilterOption[] = [
    'all',
    'cube',
    'sphere',
    'torus',
    'octahedron',
    'dodecahedron',
    'icosahedron',
    'cone',
    'cylinder',
  ];

  const filteredProducts = products
    .filter((p) => filterBy === 'all' || p.shape === filterBy)
    .sort((a, b) => {
      switch (sortBy) {
        case 'featured':
          return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'name':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

  return (
    <div className="min-h-screen pt-28 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="gradient-text">All</span> Shapes
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Browse our complete collection of cosmic geometric forms.
          </p>
        </motion.div>

        {/* Filters & Sort */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-6 mb-8"
        >
          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
            {/* Shape Filters */}
            <div className="flex flex-wrap gap-2">
              {shapes.map((shape) => (
                <motion.button
                  key={shape}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setFilterBy(shape)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    filterBy === shape
                      ? 'bg-gradient-to-r from-primary to-secondary text-white'
                      : 'bg-dark-card text-gray-400 hover:text-white hover:bg-dark-border'
                  }`}
                >
                  {shape === 'all' ? 'All Shapes' : shape.charAt(0).toUpperCase() + shape.slice(1)}
                </motion.button>
              ))}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-3">
              <span className="text-gray-400 text-sm">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-dark-card border border-dark-border rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-primary transition-colors cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name">Name</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-400 mb-6"
        >
          Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'shape' : 'shapes'}
        </motion.p>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <ProductCard product={product} index={index} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* No Results */}
        {filteredProducts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="w-24 h-24 rounded-full bg-dark-card mx-auto mb-6 flex items-center justify-center">
              <svg
                className="w-12 h-12 text-gray-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2">No shapes found</h3>
            <p className="text-gray-400">
              Try adjusting your filters to find what you're looking for.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
