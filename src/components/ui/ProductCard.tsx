import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import type { Product } from '../../data/products';
import { ProductCanvas } from '../3d/ProductCanvas';
import { useCartStore } from '../../store/cartStore';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative"
    >
      <div
        className="glass rounded-2xl overflow-hidden transition-all duration-300"
        style={{
          boxShadow: isHovered
            ? `0 20px 60px ${product.color}30, 0 0 40px ${product.color}20`
            : 'none',
        }}
      >
        {/* 3D Preview */}
        <Link to={`/product/${product.id}`} className="block h-64 relative">
          <ProductCanvas product={product} />

          {/* Glow effect on hover */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(circle at center, ${product.color}20 0%, transparent 70%)`,
            }}
          />
        </Link>

        {/* Content */}
        <div className="p-6">
          <Link to={`/product/${product.id}`}>
            <h3 className="text-xl font-bold mb-2 hover:text-primary transition-colors">
              {product.name}
            </h3>
          </Link>

          <p className="text-gray-400 text-sm mb-4 line-clamp-2">
            {product.description}
          </p>

          <div className="flex items-center justify-between">
            <span
              className="text-2xl font-bold"
              style={{ color: product.color }}
            >
              ${product.price.toFixed(2)}
            </span>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => addItem(product)}
              className="px-6 py-2 rounded-xl bg-gradient-to-r from-primary to-secondary font-semibold text-sm shadow-lg shadow-primary/25 hover:shadow-primary/50 transition-shadow"
            >
              Add to Cart
            </motion.button>
          </div>
        </div>

        {/* Featured Badge */}
        {product.featured && (
          <div className="absolute top-4 right-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="px-3 py-1 rounded-full bg-gradient-to-r from-secondary to-primary text-xs font-bold"
            >
              Featured
            </motion.div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
