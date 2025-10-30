import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF, Stage, PresentationControls } from '@react-three/drei';
import * as THREE from 'three';

// Simple 3D Ring Component (fallback)
const Ring = () => {
  const meshRef = useRef();

  useFrame((state) => {
    meshRef.current.rotation.y += 0.01;
  });

  return (
    <group ref={meshRef}>
      <mesh>
        <torusGeometry args={[1, 0.3, 16, 50]} />
        <meshStandardMaterial
          color="#d4a574"
          metalness={0.9}
          roughness={0.1}
          envMapIntensity={1}
        />
      </mesh>
      {/* Gemstone */}
      <mesh position={[0, 0.8, 0]}>
        <octahedronGeometry args={[0.3]} />
        <meshStandardMaterial
          color="#ff1493"
          metalness={0.2}
          roughness={0.1}
          transparent
          opacity={0.8}
        />
      </mesh>
    </group>
  );
};

const JewelryViewer3D = ({ modelUrl }) => {
  return (
    <div className="w-full h-[500px] bg-gradient-to-br from-pearl-white to-champagne rounded-xl overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        <PresentationControls
          speed={1.5}
          global
          zoom={0.8}
          polar={[-0.1, Math.PI / 4]}
        >
          <Stage environment="city" intensity={0.6}>
            <Ring />
          </Stage>
        </PresentationControls>
        
        <OrbitControls
          enableZoom={true}
          enablePan={false}
          minDistance={3}
          maxDistance={8}
        />
      </Canvas>
      
      <div className="text-center mt-4">
        <p className="text-sm text-gray-600">
          🖱️ Drag to rotate • Scroll to zoom • Interactive 3D View
        </p>
      </div>
    </div>
  );
};

export default JewelryViewer3D;
