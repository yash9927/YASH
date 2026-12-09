import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Torus, Environment } from '@react-three/drei';

function RotatingBrandShape() {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      // Very slow, subtle rotation
      meshRef.current.rotation.y += delta * 0.05;
      meshRef.current.rotation.x += delta * 0.03;
    }
  });

  return (
    <Torus ref={meshRef} args={[2, 0.7, 64, 100]} position={[0, 0, 0]}>
      <meshPhysicalMaterial 
        color="#1e3a8a" // deep cobalt/navy tint
        metalness={0.1}
        roughness={0.05}
        transmission={0.95} // glass effect
        transparent={true}
        thickness={2}
        envMapIntensity={1.2}
        clearcoat={1}
        clearcoatRoughness={0.1}
      />
    </Torus>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 45 }}
      dpr={[1, 1.5]}
      className="absolute inset-0 w-full h-full"
    >
      <ambientLight intensity={0.2} />
      <directionalLight position={[5, 10, 5]} intensity={0.6} color="#e0f2fe" />
      <directionalLight position={[-5, -10, -5]} intensity={0.2} color="#ffffff" />
      
      <RotatingBrandShape />
      
      {/* City environment preset gives excellent reflections for the glass material */}
      <Environment preset="city" />
    </Canvas>
  );
}
