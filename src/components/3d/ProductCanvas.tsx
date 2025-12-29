import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, ContactShadows, OrbitControls } from '@react-three/drei';
import { Shape3D } from './Shape3D';
import type { Product } from '../../data/products';

interface ProductCanvasProps {
  product: Product;
  interactive?: boolean;
  autoRotate?: boolean;
}

function Loader() {
  return (
    <mesh>
      <sphereGeometry args={[0.5, 16, 16]} />
      <meshBasicMaterial color="#6366f1" wireframe />
    </mesh>
  );
}

export function ProductCanvas({
  product,
  interactive = false,
  autoRotate = true,
}: ProductCanvasProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="w-full h-full cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Canvas
        camera={{ position: [0, 0, 4], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color={product.color} />
        <spotLight
          position={[0, 5, 0]}
          angle={0.5}
          penumbra={1}
          intensity={0.8}
          color={product.emissive}
        />

        <Suspense fallback={<Loader />}>
          <Shape3D
            shape={product.shape}
            color={product.color}
            emissive={product.emissive}
            scale={1}
            hovered={hovered}
            distort={hovered}
            rotationSpeed={autoRotate ? 0.01 : 0}
          />
          <ContactShadows
            position={[0, -1.5, 0]}
            opacity={0.4}
            scale={5}
            blur={2}
            far={4}
          />
          <Environment preset="city" />
        </Suspense>

        {interactive && (
          <OrbitControls
            enablePan={false}
            enableZoom={false}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 1.5}
          />
        )}
      </Canvas>
    </div>
  );
}
