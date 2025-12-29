import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Environment, ContactShadows, OrbitControls, Float } from '@react-three/drei';
import { Shape3D } from '../components/3d/Shape3D';
import { ProductCard } from '../components/ui/ProductCard';
import { products } from '../data/products';
import { useCartStore } from '../store/cartStore';

export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);
  const setCartOpen = useCartStore((state) => state.setCartOpen);

  const product = products.find((p) => p.id === id);
  const relatedProducts = products.filter((p) => p.id !== id).slice(0, 4);

  if (!product) {
    return (
      <div className="min-h-screen pt-28 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-4xl font-bold mb-4">Shape Not Found</h1>
          <p className="text-gray-400 mb-8">
            This cosmic form has drifted into another dimension.
          </p>
          <Link to="/products">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-secondary font-bold"
            >
              Back to Collection
            </motion.button>
          </Link>
        </motion.div>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }
    setCartOpen(true);
  };

  return (
    <div className="min-h-screen pt-28 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex items-center gap-2 text-sm"
        >
          <Link to="/" className="text-gray-400 hover:text-white transition-colors">
            Home
          </Link>
          <span className="text-gray-600">/</span>
          <Link to="/products" className="text-gray-400 hover:text-white transition-colors">
            Shapes
          </Link>
          <span className="text-gray-600">/</span>
          <span className="text-primary">{product.name}</span>
        </motion.div>

        {/* Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
          {/* 3D Preview */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div
              className="glass rounded-3xl h-[500px] lg:h-[600px] overflow-hidden"
              style={{
                boxShadow: `0 20px 80px ${product.color}30`,
              }}
            >
              <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
                <ambientLight intensity={0.4} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <pointLight position={[-10, -10, -10]} intensity={0.5} color={product.color} />
                <spotLight
                  position={[0, 10, 0]}
                  angle={0.5}
                  penumbra={1}
                  intensity={1}
                  color={product.emissive}
                />

                <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
                  <Shape3D
                    shape={product.shape}
                    color={product.color}
                    emissive={product.emissive}
                    scale={1.5}
                    distort
                    rotationSpeed={0.005}
                  />
                </Float>

                <ContactShadows
                  position={[0, -2, 0]}
                  opacity={0.4}
                  scale={8}
                  blur={2}
                  far={4}
                />
                <Environment preset="city" />
                <OrbitControls
                  enablePan={false}
                  enableZoom={false}
                  minPolarAngle={Math.PI / 4}
                  maxPolarAngle={Math.PI / 1.5}
                  autoRotate
                  autoRotateSpeed={2}
                />
              </Canvas>
            </div>

            {/* Drag hint */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="absolute bottom-4 left-1/2 -translate-x-1/2 glass px-4 py-2 rounded-full text-sm text-gray-400"
            >
              Drag to rotate
            </motion.div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col"
          >
            {product.featured && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="inline-flex self-start px-4 py-1 rounded-full bg-gradient-to-r from-secondary to-primary text-sm font-bold mb-4"
              >
                Featured Shape
              </motion.div>
            )}

            <h1 className="text-4xl md:text-5xl font-bold mb-4">{product.name}</h1>

            <div className="flex items-center gap-4 mb-6">
              <span
                className="text-4xl font-bold"
                style={{ color: product.color }}
              >
                ${product.price.toFixed(2)}
              </span>
              <span className="px-3 py-1 rounded-lg bg-green-500/20 text-green-400 text-sm font-medium">
                In Stock
              </span>
            </div>

            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              {product.description}
            </p>

            {/* Shape Type */}
            <div className="glass rounded-xl p-4 mb-6">
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-lg"
                  style={{
                    background: `linear-gradient(135deg, ${product.color}, ${product.emissive})`,
                  }}
                />
                <div>
                  <p className="text-gray-400 text-sm">Shape Type</p>
                  <p className="font-bold capitalize">{product.shape}</p>
                </div>
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4 mb-8">
              <span className="text-gray-400">Quantity:</span>
              <div className="flex items-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-xl bg-dark-card flex items-center justify-center hover:bg-primary/20 transition-colors text-lg font-bold"
                >
                  -
                </motion.button>
                <span className="w-12 text-center text-xl font-bold">{quantity}</span>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-xl bg-dark-card flex items-center justify-center hover:bg-primary/20 transition-colors text-lg font-bold"
                >
                  +
                </motion.button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                className="flex-1 py-4 rounded-xl bg-gradient-to-r from-primary to-secondary font-bold text-lg shadow-lg shadow-primary/25 hover:shadow-primary/50 transition-shadow"
              >
                Add to Cart - ${(product.price * quantity).toFixed(2)}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  handleAddToCart();
                  navigate('/products');
                }}
                className="px-8 py-4 rounded-xl glass border border-primary/30 font-bold text-lg hover:border-primary transition-colors"
              >
                Buy Now
              </motion.button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-dark-border">
              {[
                { icon: '⚡', label: 'Instant Delivery' },
                { icon: '🛡️', label: 'Lifetime Warranty' },
                { icon: '🔄', label: '30-Day Returns' },
                { icon: '✨', label: 'Premium Quality' },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex items-center gap-2 text-gray-400"
                >
                  <span>{feature.icon}</span>
                  <span className="text-sm">{feature.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-8">
            <span className="gradient-text">Related</span> Shapes
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProduct, index) => (
              <ProductCard key={relatedProduct.id} product={relatedProduct} index={index} />
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
}
