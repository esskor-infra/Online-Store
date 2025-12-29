import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Environment, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function FloatingShape({
  position,
  color,
  emissive,
  geometry,
  scale = 1,
  rotationSpeed = 0.01,
}: {
  position: [number, number, number];
  color: string;
  emissive: string;
  geometry: 'box' | 'sphere' | 'torus' | 'octahedron' | 'icosahedron' | 'dodecahedron';
  scale?: number;
  rotationSpeed?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += rotationSpeed;
      meshRef.current.rotation.y += rotationSpeed * 0.7;
    }
  });

  const getGeometry = () => {
    switch (geometry) {
      case 'box':
        return <boxGeometry args={[1, 1, 1]} />;
      case 'sphere':
        return <sphereGeometry args={[0.7, 32, 32]} />;
      case 'torus':
        return <torusGeometry args={[0.5, 0.2, 16, 32]} />;
      case 'octahedron':
        return <octahedronGeometry args={[0.7]} />;
      case 'icosahedron':
        return <icosahedronGeometry args={[0.7]} />;
      case 'dodecahedron':
        return <dodecahedronGeometry args={[0.6]} />;
      default:
        return <sphereGeometry args={[0.7, 32, 32]} />;
    }
  };

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={2}>
      <mesh ref={meshRef} position={position} scale={scale}>
        {getGeometry()}
        <MeshDistortMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={0.5}
          roughness={0.1}
          metalness={0.9}
          distort={0.2}
          speed={2}
        />
      </mesh>
    </Float>
  );
}

function CentralSphere() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={meshRef} scale={2}>
        <icosahedronGeometry args={[1, 1]} />
        <MeshDistortMaterial
          color="#6366f1"
          emissive="#4f46e5"
          emissiveIntensity={0.6}
          roughness={0}
          metalness={1}
          distort={0.4}
          speed={3}
        />
      </mesh>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#6366f1" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ec4899" />
      <spotLight
        position={[0, 10, 0]}
        angle={0.5}
        penumbra={1}
        intensity={1}
        color="#14b8a6"
      />

      <CentralSphere />

      {/* Surrounding floating shapes */}
      <FloatingShape
        position={[-4, 2, -2]}
        color="#ec4899"
        emissive="#db2777"
        geometry="torus"
        scale={0.8}
        rotationSpeed={0.015}
      />
      <FloatingShape
        position={[4, -1, -3]}
        color="#14b8a6"
        emissive="#0d9488"
        geometry="octahedron"
        scale={0.9}
        rotationSpeed={0.012}
      />
      <FloatingShape
        position={[-3, -2, -1]}
        color="#f59e0b"
        emissive="#d97706"
        geometry="box"
        scale={0.7}
        rotationSpeed={0.02}
      />
      <FloatingShape
        position={[3, 3, -4]}
        color="#8b5cf6"
        emissive="#7c3aed"
        geometry="dodecahedron"
        scale={0.6}
        rotationSpeed={0.018}
      />
      <FloatingShape
        position={[-5, 0, -5]}
        color="#06b6d4"
        emissive="#0891b2"
        geometry="icosahedron"
        scale={0.5}
        rotationSpeed={0.022}
      />
      <FloatingShape
        position={[5, 1, -2]}
        color="#22c55e"
        emissive="#16a34a"
        geometry="sphere"
        scale={0.6}
        rotationSpeed={0.01}
      />

      <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
      <Environment preset="night" />
    </>
  );
}

export function HeroScene() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
