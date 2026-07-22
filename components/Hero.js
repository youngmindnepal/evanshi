'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowRight,
  Play,
  Users,
  Briefcase,
  Star,
  Zap,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import CountUp from 'react-countup';

const loadThreeJS = () => import('three');

const floatingWords = [
  'React',
  'Next.js',
  'Node.js',
  'Python',
  'AI/ML',
  'Cloud',
  'DevOps',
  'Flutter',
  'MongoDB',
  'AWS',
];

export default function Hero() {
  const canvasRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeWord, setActiveWord] = useState(0);
  const [isClient, setIsClient] = useState(false);
  const [positions, setPositions] = useState([]);
  const animationIdRef = useRef(null);
  const threeInitialized = useRef(false);

  useEffect(() => {
    setIsClient(true);
    setPositions(
      floatingWords.map(() => ({
        initialX: Math.random() * 100 - 50,
        initialY: Math.random() * 100,
        animateX: Math.random() * 100 - 50,
        animateY: Math.random() * 100,
      }))
    );
  }, []);

  useEffect(() => {
    const interval = setInterval(
      () => setActiveWord((prev) => (prev + 1) % floatingWords.length),
      2000
    );
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isClient || threeInitialized.current || !canvasRef.current) return;
    threeInitialized.current = true;

    let scene,
      camera,
      renderer,
      particlesMesh,
      shapes = [];
    let resizeObserver;

    const init = async () => {
      const THREE = await loadThreeJS();
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
      );
      renderer = new THREE.WebGLRenderer({
        canvas: canvasRef.current,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      const geometries = [
        new THREE.IcosahedronGeometry(0.6, 1),
        new THREE.OctahedronGeometry(0.5, 1),
        new THREE.TorusGeometry(0.4, 0.15, 16, 24),
        new THREE.IcosahedronGeometry(0.4, 1),
      ];

      shapes = geometries.map((geo, i) => {
        const material = new THREE.MeshBasicMaterial({
          color: new THREE.Color().setHSL(0.58 + i * 0.03, 0.7, 0.55),
          wireframe: true,
          transparent: true,
          opacity: 0.1,
        });
        const mesh = new THREE.Mesh(geo, material);
        mesh.position.set(
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 6,
          (Math.random() - 0.5) * 3
        );
        mesh.userData = {
          rotationSpeed: {
            x: (Math.random() - 0.5) * 0.003,
            y: (Math.random() - 0.5) * 0.003,
          },
          floatSpeed: Math.random() * 0.2 + 0.15,
          floatAmplitude: Math.random() * 0.3 + 0.2,
          baseY: mesh.position.y,
        };
        return mesh;
      });
      shapes.forEach((shape) => scene.add(shape));

      const particlesCount = 600;
      const posArray = new Float32Array(particlesCount * 3);
      for (let i = 0; i < particlesCount * 3; i += 3) {
        posArray[i] = (Math.random() - 0.5) * 12;
        posArray[i + 1] = (Math.random() - 0.5) * 12;
        posArray[i + 2] = (Math.random() - 0.5) * 6;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
      const pMat = new THREE.PointsMaterial({
        size: 0.015,
        color: new THREE.Color('#7b84ff'),
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      particlesMesh = new THREE.Points(pGeo, pMat);
      scene.add(particlesMesh);
      camera.position.z = 5;

      const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };
      resizeObserver = new ResizeObserver(handleResize);
      if (canvasRef.current?.parentElement)
        resizeObserver.observe(canvasRef.current.parentElement);
      window.addEventListener('resize', handleResize);

      const animate = () => {
        animationIdRef.current = requestAnimationFrame(animate);
        const time = Date.now() * 0.001;
        shapes.forEach((shape) => {
          shape.rotation.x += shape.userData.rotationSpeed.x;
          shape.rotation.y += shape.userData.rotationSpeed.y;
          shape.position.y =
            shape.userData.baseY +
            Math.sin(time * shape.userData.floatSpeed) *
              shape.userData.floatAmplitude;
        });
        particlesMesh.rotation.y += 0.0002 + mousePosition.x * 0.00005;
        particlesMesh.rotation.x += 0.0001 + mousePosition.y * 0.00003;
        renderer.render(scene, camera);
      };
      animate();
    };
    init();

    return () => {
      if (animationIdRef.current) cancelAnimationFrame(animationIdRef.current);
      if (resizeObserver) resizeObserver.disconnect();
      if (renderer) renderer.dispose();
      if (scene) scene.clear();
    };
  }, [isClient]);

  useEffect(() => {
    const handler = (e) =>
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    window.addEventListener('mousemove', handler, { passive: true });
    return () => window.removeEventListener('mousemove', handler);
  }, []);

  const stats = [
    {
      value: 5000,
      suffix: '+',
      label: 'Students Trained',
      icon: Users,
      color: '#7b84ff',
    },
    {
      value: 95,
      suffix: '%',
      label: 'Placement Rate',
      icon: TrendingUp,
      color: '#3ddc93',
    },
    {
      value: 200,
      suffix: '+',
      label: 'Hiring Partners',
      icon: Briefcase,
      color: '#e3b65a',
    },
    {
      value: 4.9,
      suffix: '',
      label: 'Student Rating',
      icon: Star,
      color: '#7b84ff',
      decimal: true,
      prefix: '★ ',
    },
  ];

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'var(--bg)' }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 z-[1]" />
      <div
        className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full blur-[120px] z-[2]"
        style={{
          background:
            'radial-gradient(circle, var(--accent-soft), transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full blur-[120px] z-[2]"
        style={{
          background:
            'radial-gradient(circle, var(--gold-soft), transparent 70%)',
        }}
      />
      <div className="absolute inset-0 z-[3] field-grid" />

      {isClient && positions.length > 0 && (
        <div className="absolute inset-0 z-[4] overflow-hidden pointer-events-none">
          {floatingWords.map((word, i) => (
            <motion.div
              key={word}
              className="absolute font-bold text-5xl sm:text-7xl"
              style={{ color: 'var(--text-faint)', opacity: 0.04 }}
              initial={{
                x: `${positions[i]?.initialX || 0}%`,
                y: `${positions[i]?.initialY || 0}%`,
              }}
              animate={{
                x: `${positions[i]?.animateX || 0}%`,
                y: `${positions[i]?.animateY || 0}%`,
              }}
              transition={{
                duration: 25 + Math.random() * 15,
                repeat: Infinity,
                repeatType: 'reverse',
                ease: 'linear',
              }}
            >
              {word}
            </motion.div>
          ))}
        </div>
      )}

      <div className="relative z-20 container-max py-32">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="badge mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                style={{ backgroundColor: 'var(--accent)' }}
              />
              <span
                className="relative inline-flex rounded-full h-2 w-2"
                style={{ backgroundColor: 'var(--accent)' }}
              />
            </span>
            Admissions Open for 2025
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.95] tracking-tight mb-8"
          >
            Transform Your{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[var(--accent)] to-[var(--gold)]">
              Tech Career
            </span>
            <br />
            <span className="text-muted">With Industry Experts</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg sm:text-xl text-muted max-w-2xl mx-auto mb-10"
          >
            World-class training, real-world internships, and mentorship from
            leaders at{' '}
            <span className="font-semibold" style={{ color: 'var(--text)' }}>
              Google
            </span>
            ,{' '}
            <span className="font-semibold" style={{ color: 'var(--text)' }}>
              Microsoft
            </span>
            ,{' '}
            <span className="font-semibold" style={{ color: 'var(--text)' }}>
              Amazon
            </span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
          >
            <Link
              href="/programs"
              className="btn btn-primary text-lg px-8 py-4 gap-2"
            >
              <Sparkles size={20} strokeWidth={2} />
              Explore Programs
              <ArrowRight size={20} strokeWidth={2.5} />
            </Link>
            <Link
              href="/internship"
              className="btn btn-outline text-lg px-8 py-4 gap-2"
            >
              <Play
                size={20}
                strokeWidth={2.5}
                style={{ color: 'var(--accent)' }}
              />
              Apply for Internship
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="card p-5 text-center"
              >
                <stat.icon
                  className="w-5 h-5 mx-auto mb-3"
                  style={{ color: stat.color }}
                  strokeWidth={2}
                />
                <div
                  className="text-2xl sm:text-3xl font-black mb-1"
                  style={{ color: 'var(--text)' }}
                >
                  {stat.prefix}
                  <CountUp
                    end={stat.value}
                    duration={2}
                    decimals={stat.decimal ? 1 : 0}
                  />
                  {stat.suffix}
                </div>
                <div
                  className="text-xs tracking-wide uppercase"
                  style={{ color: 'var(--text-faint)' }}
                >
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex flex-col items-center gap-2 cursor-pointer"
              onClick={() =>
                window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })
              }
            >
              <span
                className="text-[10px] tracking-[0.3em] uppercase"
                style={{ color: 'var(--text-faint)' }}
              >
                Scroll
              </span>
              <div
                className="w-6 h-10 rounded-full border flex items-start justify-center p-1.5"
                style={{ borderColor: 'var(--border)' }}
              >
                <motion.div
                  className="w-1 h-2.5 rounded-full"
                  style={{ background: 'var(--accent)' }}
                  animate={{ y: [0, 12, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
