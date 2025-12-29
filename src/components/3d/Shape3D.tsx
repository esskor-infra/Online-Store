import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';
import type { Product } from '../../data/products';

interface Shape3DProps {
  shape: Product['shape'];
  color: string;
  emissive: string;
  scale?: number;
  wobble?: boolean;
  distort?: boolean;
  rotationSpeed?: number;
  floatSpeed?: number;
  hovered?: boolean;
}

export function Shape3D({
  shape,
  color,
  emissive,
  scale = 1,
  wobble = false,
  distort = false,
  rotationSpeed = 0.01,
  floatSpeed = 1,
  hovered = false,
}: Shape3DProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const initialY = useRef(0);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += rotationSpeed;
      meshRef.current.rotation.y += rotationSpeed * 1.5;

      // Floating animation
      meshRef.current.position.y =
        initialY.current + Math.sin(state.clock.elapsedTime * floatSpeed) * 0.2;

      // Scale animation on hover
      const targetScale = hovered ? scale * 1.15 : scale;
      meshRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.1
      );
    }
  });

  const getGeometry = () => {
    switch (shape) {
      case 'cube':
        return <boxGeometry args={[1.5, 1.5, 1.5]} />;
      case 'sphere':
        return <sphereGeometry args={[1, 64, 64]} />;
      case 'torus':
        return <torusGeometry args={[0.8, 0.4, 32, 64]} />;
      case 'octahedron':
        return <octahedronGeometry args={[1, 0]} />;
      case 'dodecahedron':
        return <dodecahedronGeometry args={[1, 0]} />;
      case 'icosahedron':
        return <icosahedronGeometry args={[1, 0]} />;
      case 'cone':
        return <coneGeometry args={[1, 1.5, 32]} />;
      case 'cylinder':
        return <cylinderGeometry args={[0.8, 0.8, 1.5, 32]} />;
      default:
        return <sphereGeometry args={[1, 32, 32]} />;
    }
  };

  const getMaterial = () => {
    if (distort) {
      return (
        <MeshDistortMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={hovered ? 0.8 : 0.4}
          roughness={0.2}
          metalness={0.8}
          distort={0.3}
          speed={2}
        />
      );
    }
    if (wobble) {
      return (
        <MeshWobbleMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={hovered ? 0.8 : 0.4}
          roughness={0.2}
          metalness={0.8}
          factor={0.4}
          speed={2}
        />
      );
    }
    return (
      <meshStandardMaterial
        color={color}
        emissive={emissive}
        emissiveIntensity={hovered ? 0.8 : 0.4}
        roughness={0.2}
        metalness={0.8}
      />
    );
  };

  return (
    <mesh ref={meshRef} scale={scale}>
      {getGeometry()}
      {getMaterial()}
    </mesh>
  );
}
