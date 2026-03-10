import { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Sphere, Billboard, Text, Stars, Float, Trail } from '@react-three/drei';
import * as THREE from 'three';

const CAT_COLORS = {
  'Web Development':    '#0ef6cc',
  'Data Science':       '#f9a825',
  'DevOps':             '#a78bfa',
  'Mobile Development': '#f472b6',
  'Cybersecurity':      '#ff4757',
  'Database':           '#38bdf8',
  'Other':              '#94a3b8',
};
const DIFF_RADIUS = { Beginner: 0.28, Intermediate: 0.40, Advanced: 0.54 };

/* Ambient floating particles */
function Particles({ count = 120 }) {
  const mesh = useRef();
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 28;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 28;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 28;
    }
    return pos;
  }, [count]);

  useFrame(({ clock }) => {
    if (mesh.current) {
      mesh.current.rotation.y = clock.elapsedTime * 0.02;
      mesh.current.rotation.x = clock.elapsedTime * 0.01;
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.06} color="#0ef6cc" transparent opacity={0.35} sizeAttenuation />
    </points>
  );
}

/* Individual skill node */
function SkillNode({ skill, position, isSelected, onSelect, progress }) {
  const meshRef = useRef();
  const glowRef = useRef();
  const [hovered, setHovered] = useState(false);

  const color = CAT_COLORS[skill.category] || '#94a3b8';
  const radius = DIFF_RADIUS[skill.difficulty] || 0.35;
  const status = progress?.status;
  const isCompleted = status === 'completed';
  const isInProgress = status === 'in_progress';

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.elapsedTime;
    meshRef.current.position.y = position[1] + Math.sin(t * 0.6 + position[0] * 1.3) * 0.18;
    if (glowRef.current) {
      const scale = (hovered || isSelected) ? 1.4 + Math.sin(t * 3) * 0.08 : 1.15 + Math.sin(t * 1.2) * 0.05;
      glowRef.current.scale.setScalar(scale);
    }
  });

  const nodeColor   = isCompleted ? '#0ef6cc' : isInProgress ? color : color;
  const emissive    = isCompleted ? '#004d3a' : isInProgress ? color : '#000';
  const emissiveInt = (hovered || isSelected) ? 1.0 : isCompleted ? 0.6 : isInProgress ? 0.35 : 0.08;

  return (
    <group position={position}>
      {/* Glow halo */}
      <Sphere ref={glowRef} args={[radius * 2.2, 24, 24]}>
        <meshBasicMaterial color={isCompleted ? '#0ef6cc' : color} transparent
          opacity={(hovered || isSelected) ? 0.35 : 0.12} />
      </Sphere>

      {/* Core sphere */}
      <Sphere ref={meshRef} args={[radius, 48, 48]}
        onPointerOver={e => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = 'default'; }}
        onClick={e => { e.stopPropagation(); onSelect(skill); }}
      >
        <meshStandardMaterial color={nodeColor} emissive={emissive} emissiveIntensity={emissiveInt}
          roughness={0.15} metalness={0.8} />
      </Sphere>

      {/* Selection ring */}
      {isSelected && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius * 1.8, 0.025, 8, 48]} />
          <meshBasicMaterial color={color} />
        </mesh>
      )}

      {/* Completed checkmark */}
      {isCompleted && (
        <Billboard>
          <Text position={[0, radius + 0.18, 0]} fontSize={0.22} color="#0ef6cc" anchorX="center">✓</Text>
        </Billboard>
      )}

      {/* Hover label */}
      {(hovered || isSelected) && (
        <Billboard>
          <Text position={[0, radius + 0.42, 0]} fontSize={0.2} color="#e5e7eb" anchorX="center" maxWidth={2.5}>
            {skill.skillName}
          </Text>
          <Text position={[0, radius + 0.18, 0]} fontSize={0.15} color={color} anchorX="center">
            {skill.category} · {skill.difficulty}
          </Text>
        </Billboard>
      )}
    </group>
  );
}

/* Connection lines between skills in same category */
function Connections({ skills, positions }) {
  const lines = useMemo(() => {
    const result = [];
    const byCategory = {};
    skills.forEach((skill, i) => {
      if (!byCategory[skill.category]) byCategory[skill.category] = [];
      byCategory[skill.category].push(i);
    });
    Object.values(byCategory).forEach(indices => {
      for (let a = 0; a < indices.length - 1; a++) {
        for (let b = a + 1; b < indices.length; b++) {
          const ia = indices[a], ib = indices[b];
          result.push({ from: positions[ia], to: positions[ib], color: CAT_COLORS[skills[ia].category] });
        }
      }
    });
    return result;
  }, [skills, positions]);

  return (
    <>
      {lines.map((l, i) => {
        const pts = [new THREE.Vector3(...l.from), new THREE.Vector3(...l.to)];
        const geo = new THREE.BufferGeometry().setFromPoints(pts);
        return (
          <line key={i} geometry={geo}>
            <lineBasicMaterial color={l.color} transparent opacity={0.12} />
          </line>
        );
      })}
    </>
  );
}

function Scene({ skills, progressMap, onSelectSkill, selectedSkill }) {
  const positions = useMemo(() => {
    const catOrder = Object.keys(CAT_COLORS);
    return skills.map((skill, i) => {
      const ci = catOrder.indexOf(skill.category);
      const offset = (ci / catOrder.length) * Math.PI * 2;
      const radius = 3.2 + (i % 4) * 0.9;
      const angle  = offset + i * 0.85;
      const y = (Math.random() - 0.5) * 4;
      return [Math.cos(angle) * radius, y, Math.sin(angle) * radius];
    });
  }, [skills]);

  return (
    <>
      <Stars radius={40} depth={60} count={4000} factor={3} saturation={0} fade speed={0.4} />
      <Particles count={100} />
      <ambientLight intensity={0.45} />
      <pointLight position={[0, 0, 0]}  intensity={2.5} color="#0ef6cc" distance={25} />
      <pointLight position={[8, 5, 4]}  intensity={1.5} color="#a78bfa" distance={20} />
      <pointLight position={[-6,-5,-4]} intensity={1.2} color="#f9a825" distance={18} />

      <Connections skills={skills} positions={positions} />

      {skills.map((skill, i) => (
        <SkillNode key={skill._id} skill={skill} position={positions[i]}
          isSelected={selectedSkill?._id === skill._id}
          onSelect={onSelectSkill}
          progress={progressMap[skill._id]} />
      ))}

      <OrbitControls enableZoom enablePan={false} autoRotate autoRotateSpeed={0.35}
        minDistance={5} maxDistance={22} />
    </>
  );
}

export default function SkillGalaxy({ skills = [], progressMap = {}, onSelectSkill, selectedSkill }) {
  return (
    <div className="w-full h-full relative">
      <Canvas camera={{ position: [0, 4, 14], fov: 58 }}
        gl={{ antialias: true, alpha: true }} style={{ background: 'transparent' }}>
        <Scene skills={skills} progressMap={progressMap}
          onSelectSkill={onSelectSkill} selectedSkill={selectedSkill} />
      </Canvas>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 card p-3 max-w-[200px]">
        <p className="font-mono text-xs mb-2" style={{ color: 'var(--text-lo)', letterSpacing: '.08em' }}>SKILL TYPES</p>
        <div className="grid grid-cols-2 gap-1">
          {Object.entries(CAT_COLORS).slice(0, 6).map(([cat, color]) => (
            <div key={cat} className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: color, boxShadow: `0 0 6px ${color}` }} />
              <span className="text-xs truncate" style={{ color: 'var(--text-mid)' }}>{cat.split(' ')[0]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute top-4 right-4 text-right">
        <p className="font-mono text-xs" style={{ color: 'var(--text-lo)' }}>Drag · Zoom · Click</p>
      </div>
    </div>
  );
}
