import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial, Stars, Float, Trail } from '@react-three/drei';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Map, TrendingUp, Star, Shield, Globe, Cpu } from 'lucide-react';
import * as THREE from 'three';

/* ── 3D Hero Scene ── */
function CoreOrb() {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.x = clock.elapsedTime * 0.12;
      ref.current.rotation.y = clock.elapsedTime * 0.18;
    }
  });
  return (
    <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.5}>
      <Sphere ref={ref} args={[2, 96, 96]}>
        <MeshDistortMaterial color="#0a1f30" distort={0.45} speed={2.5}
          roughness={0.05} metalness={0.95} transparent opacity={0.95}
          envMapIntensity={1} />
      </Sphere>
    </Float>
  );
}

function OrbitRing({ radius, tilt = 0, speed = 1, color }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.z = clock.elapsedTime * speed * 0.4;
  });
  return (
    <mesh ref={ref} rotation={[Math.PI / 2 + tilt, 0, 0]}>
      <torusGeometry args={[radius, 0.03, 8, 80]} />
      <meshBasicMaterial color={color} transparent opacity={0.55} />
    </mesh>
  );
}

function OrbitingPlanet({ radius, angle, speed, color, size, tilt = 0 }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime * speed + angle;
    ref.current.position.x = Math.cos(t) * radius * Math.cos(tilt);
    ref.current.position.y = Math.sin(t) * radius * Math.sin(tilt) * 0.5;
    ref.current.position.z = Math.sin(t) * radius;
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[size, 24, 24]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6}
        roughness={0.2} metalness={0.8} />
    </mesh>
  );
}

function FloatingParticles({ count = 80 }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 5 + Math.random() * 8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      p[i*3]   = r * Math.sin(phi) * Math.cos(theta);
      p[i*3+1] = r * Math.sin(phi) * Math.sin(theta);
      p[i*3+2] = r * Math.cos(phi);
    }
    return p;
  }, [count]);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.elapsedTime * 0.04;
      ref.current.rotation.x = clock.elapsedTime * 0.015;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.07} color="#0ef6cc" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

function HeroScene() {
  return (
    <>
      <Stars radius={60} depth={80} count={6000} factor={3} saturation={0} fade speed={0.25} />
      <FloatingParticles />
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 0, 0]}   intensity={4}   color="#0ef6cc" distance={30} />
      <pointLight position={[8, 6, 4]}   intensity={2.5} color="#7c3aed" distance={25} />
      <pointLight position={[-6,-5,-3]}  intensity={2}   color="#f9a825" distance={20} />
      <pointLight position={[0, 8, -4]}  intensity={1.5} color="#38bdf8" distance={18} />

      <CoreOrb />
      <OrbitRing radius={3.2} tilt={0.3}  speed={0.6}  color="#0ef6cc" />
      <OrbitRing radius={4.5} tilt={-0.8} speed={-0.4} color="#7c3aed" />
      <OrbitRing radius={5.5} tilt={1.1}  speed={0.25} color="#f9a825" />

      {[
        { radius: 3.2, angle: 0,    speed: 0.6,  color: '#0ef6cc', size: 0.28, tilt: 0.3 },
        { radius: 4.5, angle: 2.1,  speed: -0.4, color: '#a78bfa', size: 0.35, tilt: -0.8 },
        { radius: 5.5, angle: 4.2,  speed: 0.25, color: '#f9a825', size: 0.22, tilt: 1.1 },
        { radius: 3.2, angle: 3.8,  speed: 0.6,  color: '#f472b6', size: 0.2,  tilt: 0.3 },
        { radius: 4.5, angle: 5.0,  speed: -0.4, color: '#ff4757', size: 0.25, tilt: -0.8 },
      ].map((p, i) => <OrbitingPlanet key={i} {...p} />)}

      <OrbitControls enableZoom={false} enablePan={false}
        autoRotate autoRotateSpeed={0.5}
        maxPolarAngle={Math.PI / 1.6} minPolarAngle={Math.PI / 3} />
    </>
  );
}

/* ── Feature cards ── */
const FEATURES = [
  { icon: Map,         color: '#0ef6cc', title: 'Smart Roadmaps',     desc: 'Auto-generated, curated learning paths aligned to real career tracks.' },
  { icon: Zap,         color: '#f9a825', title: 'XP & Leveling',      desc: 'Earn XP for every skill you complete. Level up and build momentum.' },
  { icon: TrendingUp,  color: '#a78bfa', title: 'Deep Analytics',     desc: 'Rich charts and milestone tracking to visualize your growth over time.' },
  { icon: Star,        color: '#f472b6', title: 'Curated Resources',  desc: 'Hand-picked videos, docs, and courses — the best signal, zero noise.' },
  { icon: Shield,      color: '#ff4757', title: 'Skill Verification', desc: 'Mark skills complete and build a provable record of your expertise.' },
  { icon: Globe,       color: '#38bdf8', title: '3D Galaxy View',     desc: 'Explore your entire skill universe in an interactive 3D visualization.' },
];

const STATS = [
  { val: '20+',  label: 'Skills Available' },
  { val: '5',    label: 'Career Roadmaps' },
  { val: '100+', label: 'Resources Curated' },
  { val: 'Free', label: 'Forever' },
];

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const fadeUp  = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

export default function LandingPage() {
  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: 'var(--void)' }}>

      {/* ── Header ── */}
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 lg:px-10 py-4"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', backdropFilter: 'blur(20px)', background: 'rgba(2,4,8,0.7)' }}
        initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
            style={{ background: 'linear-gradient(135deg,rgba(14,246,204,.2),rgba(124,58,237,.25))', border: '1px solid rgba(14,246,204,.35)', boxShadow: '0 0 20px rgba(14,246,204,.2)' }}>
            🎯
          </div>
          <span className="font-display font-bold text-xl text-teal">SkillPath</span>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          {['Features', 'Roadmaps', 'Pricing'].map(l => (
            <a key={l} href={`#${l.toLowerCase()}`}
              className="font-body text-sm transition-colors"
              style={{ color: 'var(--text-mid)' }}
              onMouseEnter={e => e.target.style.color = 'var(--text-hi)'}
              onMouseLeave={e => e.target.style.color = 'var(--text-mid)'}>{l}</a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/login" className="btn btn-ghost text-sm py-2 px-4">Sign in</Link>
          <Link to="/register" className="btn btn-primary text-sm py-2 px-4">
            Get Started <ArrowRight size={14} />
          </Link>
        </div>
      </motion.header>

      {/* ── Hero ── */}
      <section className="relative h-screen flex items-center overflow-hidden">
        {/* 3D canvas */}
        <div className="absolute inset-0">
          <Canvas camera={{ position: [0, 1, 11], fov: 60 }}
            gl={{ antialias: true, alpha: true }} style={{ background: 'transparent' }}>
            <HeroScene />
          </Canvas>
        </div>

        {/* Gradient veil — left side readable area */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(90deg, rgba(2,4,8,0.92) 0%, rgba(2,4,8,0.7) 40%, rgba(2,4,8,0.1) 70%, transparent 100%)' }} />
        <div className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none"
          style={{ background: 'linear-gradient(to top, var(--void), transparent)' }} />

        {/* Hero copy */}
        <div className="relative z-10 px-6 lg:px-16 xl:px-24 pt-24 max-w-3xl">
          <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-6">
            <motion.div variants={fadeUp}>
              <span className="pill pill-teal">
                <Zap size={10} /> AI-Powered Learning Paths
              </span>
            </motion.div>

            <motion.h1 variants={fadeUp}
              className="font-display font-extrabold leading-[1.02] tracking-tight"
              style={{ fontSize: 'clamp(2.6rem,6vw,5rem)' }}>
              Map Your Path to{' '}
              <span className="text-teal">Tech Mastery</span>
            </motion.h1>

            <motion.p variants={fadeUp}
              className="font-body text-lg lg:text-xl leading-relaxed max-w-xl"
              style={{ color: 'var(--text-mid)' }}>
              SkillPath generates personalized career roadmaps, tracks your progress with XP and levels, and surfaces the best learning resources — all in one beautiful platform.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4">
              <Link to="/register" className="btn btn-primary text-base px-7 py-3.5">
                Start for free <ArrowRight size={16} />
              </Link>
              <Link to="/login" className="btn btn-ghost text-base px-6 py-3.5">
                Sign in
              </Link>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-5 pt-2">
              {['No credit card', 'Free forever', 'Open source'].map(t => (
                <div key={t} className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-lo)' }}>
                  <div className="w-4 h-4 rounded-full flex items-center justify-center text-xs"
                    style={{ background: 'rgba(14,246,204,.15)', color: 'var(--teal)' }}>✓</div>
                  {t}
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <section className="py-10 px-6" style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', background: 'var(--abyss)' }}>
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map(({ val, label }, i) => (
            <motion.div key={label} className="text-center"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <p className="font-display font-bold text-3xl text-teal mb-1">{val}</p>
              <p className="font-body text-sm" style={{ color: 'var(--text-mid)' }}>{label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="font-mono text-xs mb-3 pill pill-neutral mx-auto w-fit">PLATFORM FEATURES</p>
            <h2 className="font-display font-bold mb-4" style={{ fontSize: 'clamp(2rem,4vw,3rem)' }}>
              Everything you need to <span className="text-amber">grow faster</span>
            </h2>
            <p className="font-body text-lg max-w-lg mx-auto" style={{ color: 'var(--text-mid)' }}>
              A complete system for mapping, tracking, and accelerating your tech career.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map(({ icon: Icon, color, title, desc }, i) => (
              <motion.div key={title} className="card card-glow-teal p-6 group"
                initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -6 }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: color + '15', border: `1px solid ${color}30` }}>
                  <Icon size={22} style={{ color }} />
                </div>
                <h3 className="font-display font-bold text-lg mb-2">{title}</h3>
                <p className="font-body text-sm leading-relaxed" style={{ color: 'var(--text-mid)' }}>{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3D Showcase callout ── */}
      <section className="py-24 px-6" style={{ background: 'var(--abyss)' }}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <p className="pill pill-teal mb-4">3D VISUALIZATION</p>
            <h2 className="font-display font-bold mb-5" style={{ fontSize: 'clamp(1.8rem,3.5vw,2.8rem)' }}>
              Explore your skills as a <span className="text-teal">living galaxy</span>
            </h2>
            <p className="font-body leading-relaxed mb-6" style={{ color: 'var(--text-mid)' }}>
              Every skill becomes a planet orbiting your career solar system. Click to inspect, track progress, and watch your galaxy grow as you level up.
            </p>
            <Link to="/register" className="btn btn-primary inline-flex">
              Try the Galaxy <ArrowRight size={16} />
            </Link>
          </motion.div>

          <motion.div className="card p-2 overflow-hidden" style={{ height: 320 }}
            initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <Canvas camera={{ position: [0, 2, 10], fov: 55 }}
              gl={{ antialias: true, alpha: true }} style={{ background: 'transparent', borderRadius: 16 }}>
              <Stars radius={30} count={2000} factor={2} saturation={0} fade speed={0.4} />
              <ambientLight intensity={0.3} />
              <pointLight position={[0,0,0]} intensity={3} color="#0ef6cc" distance={20} />
              <pointLight position={[5,4,3]} intensity={2} color="#a78bfa" distance={15} />
              {[
                { pos: [2.5, 0.5, 0],  color: '#0ef6cc', r: 0.45 },
                { pos: [-2.2,-0.8, 0.5], color: '#f9a825', r: 0.38 },
                { pos: [0.5, 2.2, -1], color: '#a78bfa', r: 0.32 },
                { pos: [-0.8,-2, 0.8], color: '#f472b6', r: 0.28 },
                { pos: [1.8,-1.8, -0.5], color: '#ff4757', r: 0.24 },
              ].map((p, i) => (
                <Float key={i} speed={1.5 + i*0.4} rotationIntensity={0.6} floatIntensity={0.6}>
                  <Sphere args={[p.r, 24, 24]} position={p.pos}>
                    <meshStandardMaterial color={p.color} emissive={p.color}
                      emissiveIntensity={0.5} roughness={0.15} metalness={0.8} />
                  </Sphere>
                </Float>
              ))}
              <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} />
            </Canvas>
          </motion.div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-28 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div className="card p-12 lg:p-16 relative overflow-hidden"
            style={{ border: '1px solid rgba(14,246,204,0.15)', boxShadow: '0 0 80px rgba(14,246,204,0.06)' }}
            initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(14,246,204,.08), transparent 70%)' }} />
            <div className="relative z-10">
              <div className="text-5xl mb-5">🎯</div>
              <h2 className="font-display font-bold mb-4" style={{ fontSize: 'clamp(1.8rem,3.5vw,2.8rem)' }}>
                Ready to level up?
              </h2>
              <p className="font-body text-lg mb-8" style={{ color: 'var(--text-mid)' }}>
                Join developers mapping their careers with SkillPath.
              </p>
              <Link to="/register" className="btn btn-primary text-base px-9 py-4 inline-flex">
                Create your roadmap <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-8 px-6 text-center" style={{ borderTop: '1px solid var(--border)' }}>
        <p className="font-body text-sm" style={{ color: 'var(--text-lo)' }}>
          © 2024 SkillPath · Built with React, Three.js & MongoDB
        </p>
      </footer>
    </div>
  );
}
