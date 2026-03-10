import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float } from '@react-three/drei';

function Orb({ color, speed = 1, distort = 0.45 }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.x = clock.elapsedTime * 0.18 * speed;
      ref.current.rotation.y = clock.elapsedTime * 0.22 * speed;
    }
  });
  return (
    <Float speed={2.5} rotationIntensity={0.4} floatIntensity={0.7}>
      <Sphere ref={ref} args={[1, 64, 64]}>
        <MeshDistortMaterial color={color} attach="material" distort={distort} speed={2.5}
          roughness={0.05} metalness={0.9} transparent opacity={0.9} />
      </Sphere>
    </Float>
  );
}

export default function DashboardOrb({ color = '#0ef6cc', size = 180 }) {
  return (
    <div style={{ width: size, height: size }}>
      <Canvas camera={{ position: [0, 0, 3.2], fov: 50 }}
        gl={{ antialias: true, alpha: true }} style={{ background: 'transparent' }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[3, 3, 3]}  intensity={3} color={color} />
        <pointLight position={[-3,-2,-2]} intensity={1.5} color="#a78bfa" />
        <Orb color={color} />
      </Canvas>
    </div>
  );
}
