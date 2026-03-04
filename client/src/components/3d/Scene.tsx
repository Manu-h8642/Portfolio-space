import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Stars, Float, Clouds, Cloud, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { MotionValue } from "framer-motion";

interface SceneProps {
  scrollProgress: MotionValue<number>;
}

function CameraController({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  useFrame(({ camera }) => {
    // Scroll progress goes 0 -> 1
    // Camera moves forward into the scene along Z axis
    const progress = scrollProgress.get();
    
    // Map progress (0 -> 1) to Z position (15 -> -120)
    const targetZ = 15 - (progress * 135);
    
    // Add slight sway to camera based on scroll
    const swayX = Math.sin(progress * Math.PI * 4) * 2;
    const swayY = Math.cos(progress * Math.PI * 4) * 1;

    // Smooth dampening
    camera.position.z += (targetZ - camera.position.z) * 0.05;
    camera.position.x += (swayX - camera.position.x) * 0.05;
    camera.position.y += (swayY - camera.position.y) * 0.05;
  });
  return null;
}

function TechOrbs() {
  const orbs = useMemo(() => {
    return Array.from({ length: 15 }).map(() => ({
      position: [
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 30,
        -20 - Math.random() * 80 // Spread them along the Z axis where camera travels
      ] as [number, number, number],
      scale: Math.random() * 0.8 + 0.2,
      color: Math.random() > 0.5 ? '#8A2BE2' : '#00f3ff'
    }));
  }, []);

  return (
    <>
      {orbs.map((orb, i) => (
        <Float key={i} speed={2} rotationIntensity={2} floatIntensity={3}>
          <mesh position={orb.position}>
            <sphereGeometry args={[orb.scale, 32, 32]} />
            <meshStandardMaterial 
              color={orb.color} 
              emissive={orb.color} 
              emissiveIntensity={2} 
              toneMapped={false} 
              wireframe={Math.random() > 0.7}
            />
            {/* Inner core for wireframe ones */}
            {Math.random() > 0.7 && (
              <mesh scale={0.6}>
                 <sphereGeometry args={[orb.scale, 16, 16]} />
                 <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={5} />
              </mesh>
            )}
          </mesh>
        </Float>
      ))}
    </>
  );
}

export default function Scene({ scrollProgress }: SceneProps) {
  return (
    <>
      <color attach="background" args={['#050810']} />
      <fog attach="fog" args={['#050810', 10, 80]} />
      
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#8A2BE2" />
      <pointLight position={[-10, -10, -10]} intensity={1} color="#00f3ff" />

      <CameraController scrollProgress={scrollProgress} />
      
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <Sparkles count={300} scale={100} size={2} speed={0.4} opacity={0.3} color="#8A2BE2" />

      {/* Hero Clouds */}
      <Clouds material={THREE.MeshBasicMaterial}>
        <Cloud segments={40} bounds={[20, 5, 10]} volume={15} color="#150030" position={[0, -5, 5]} />
        <Cloud segments={30} bounds={[20, 10, 10]} volume={10} color="#001530" position={[15, 5, 0]} />
        <Cloud segments={30} bounds={[20, 10, 10]} volume={10} color="#1a103c" position={[-15, -5, -10]} />
        
        {/* Mid-scene clouds */}
        <Cloud segments={40} bounds={[30, 10, 20]} volume={15} color="#0b0f19" position={[0, 0, -40]} opacity={0.8} />
        
        {/* Deep scene clouds (Contact area) */}
        <Cloud segments={50} bounds={[40, 20, 20]} volume={20} color="#2a0044" position={[0, -15, -100]} />
      </Clouds>

      <TechOrbs />
    </>
  );
}
