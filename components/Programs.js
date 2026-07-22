'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';
import {
  Code2,
  Layout,
  Server,
  Smartphone,
  Cpu,
  Cloud,
  TrendingUp,
  Users,
  Monitor,
  Grid3X3,
  Shield,
  Database,
  ArrowRight,
  Star,
  Clock,
  Zap,
  Target,
  BookOpen,
  Send,
  Award,
} from 'lucide-react';

const programs = [
  {
    id: 'training',
    title: 'Student Training',
    icon: Code2,
    description:
      'Comprehensive training programs to transform beginners into industry-ready professionals.',
    accent: '#7b84ff',
    gradient: 'from-[#7b84ff] to-[#5b63ff]',
    stats: '8 Courses',
    courses: [
      {
        name: 'Full Stack Development',
        icon: Monitor,
        duration: '6 Months',
        level: 'Beginner to Advanced',
        description: 'Master frontend and backend technologies',
        featured: true,
        accent: '#7b84ff',
      },
      {
        name: 'Frontend Development',
        icon: Layout,
        duration: '4 Months',
        level: 'Beginner',
        description: 'Build beautiful, responsive user interfaces',
        accent: '#7b84ff',
      },
      {
        name: 'Backend Development',
        icon: Server,
        duration: '5 Months',
        level: 'Intermediate',
        description: 'Create robust server-side applications',
        accent: '#7b84ff',
      },
      {
        name: 'UI/UX Design',
        icon: Grid3X3,
        duration: '3 Months',
        level: 'Beginner',
        description: 'Design intuitive user experiences',
        accent: '#7b84ff',
      },
      {
        name: 'Mobile Development',
        icon: Smartphone,
        duration: '5 Months',
        level: 'Intermediate',
        description: 'Develop iOS and Android applications',
        accent: '#7b84ff',
      },
      {
        name: 'AI & Machine Learning',
        icon: Cpu,
        duration: '6 Months',
        level: 'Advanced',
        description: 'Build intelligent systems and models',
        accent: '#7b84ff',
      },
      {
        name: 'DevOps',
        icon: Shield,
        duration: '4 Months',
        level: 'Intermediate',
        description: 'Master CI/CD and cloud infrastructure',
        accent: '#7b84ff',
      },
      {
        name: 'Cloud Computing',
        icon: Cloud,
        duration: '4 Months',
        level: 'Intermediate',
        description: 'Deploy and manage cloud solutions',
        accent: '#7b84ff',
      },
    ],
  },
  {
    id: 'internship',
    title: 'Internship Programs',
    icon: TrendingUp,
    description:
      'Real-world experience on live projects with mentorship from industry experts.',
    accent: '#3ddc93',
    gradient: 'from-[#3ddc93] to-[#2bb87a]',
    stats: '3 Programs',
    courses: [
      {
        name: 'Paid Internship',
        icon: Database,
        duration: '3-6 Months',
        level: 'Project Based',
        description: 'Earn while you learn on real projects',
        featured: true,
        accent: '#3ddc93',
      },
      {
        name: 'Live Projects',
        icon: Code2,
        duration: '3 Months',
        level: 'Team Based',
        description: 'Work on production applications',
        accent: '#3ddc93',
      },
      {
        name: 'Industry Mentorship',
        icon: Users,
        duration: 'Ongoing',
        level: 'One-on-One',
        description: 'Get guidance from senior developers',
        accent: '#3ddc93',
      },
    ],
  },
  {
    id: 'software',
    title: 'Software Development',
    icon: Monitor,
    description:
      'Custom software solutions and enterprise applications built with cutting-edge technology.',
    accent: '#e3b65a',
    gradient: 'from-[#e3b65a] to-[#c99a3e]',
    stats: '4 Services',
    courses: [
      {
        name: 'Custom Software',
        icon: Code2,
        duration: 'Project Based',
        level: 'Enterprise',
        description: 'Tailored solutions for your business',
        featured: true,
        accent: '#e3b65a',
      },
      {
        name: 'Web Applications',
        icon: Layout,
        duration: '2-4 Months',
        level: 'Full Stack',
        description: 'Modern, scalable web platforms',
        accent: '#e3b65a',
      },
      {
        name: 'Mobile Apps',
        icon: Smartphone,
        duration: '3-5 Months',
        level: 'Cross-platform',
        description: 'Native and hybrid mobile solutions',
        accent: '#e3b65a',
      },
      {
        name: 'SaaS Platforms',
        icon: Cloud,
        duration: '4-6 Months',
        level: 'Scalable',
        description: 'Cloud-based software services',
        accent: '#e3b65a',
      },
    ],
  },
];

export default function Programs() {
  const [activeTab, setActiveTab] = useState('training');
  const [hoveredCourse, setHoveredCourse] = useState(null);
  const [mounted, setMounted] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const particlesMeshRef = useRef(null);
  const linesRef = useRef(null);
  const animationIdRef = useRef(null);

  const activeProgram = programs.find((p) => p.id === activeTab);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted || !particlesMeshRef.current) return;
    const color = new THREE.Color(activeProgram?.accent || '#7b84ff');
    particlesMeshRef.current.material.color = color;
    if (linesRef.current) linesRef.current.material.color = color;
  }, [activeTab, mounted]);

  useEffect(() => {
    const handler = (e) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      }
    };
    window.addEventListener('mousemove', handler);
    return () => window.removeEventListener('mousemove', handler);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    });
    const container = sectionRef.current;
    if (!container) return;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      renderer.setSize(rect.width, rect.height);
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
    };
    updateSize();

    const particlesCount = 150;
    const posArray = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i += 3) {
      posArray[i] = (Math.random() - 0.5) * 10;
      posArray[i + 1] = (Math.random() - 0.5) * 8;
      posArray[i + 2] = (Math.random() - 0.5) * 3;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.03,
      color: new THREE.Color(activeProgram?.accent || '#7b84ff'),
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particlesMesh = new THREE.Points(pGeo, pMat);
    scene.add(particlesMesh);
    particlesMeshRef.current = particlesMesh;

    const linesPositions = [];
    for (let i = 0; i < particlesCount; i += 15) {
      for (let j = i + 15; j < Math.min(i + 50, particlesCount); j += 15) {
        const x1 = posArray[i * 3],
          y1 = posArray[i * 3 + 1],
          z1 = posArray[i * 3 + 2];
        const x2 = posArray[j * 3],
          y2 = posArray[j * 3 + 1],
          z2 = posArray[j * 3 + 2];
        if (Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2 + (z2 - z1) ** 2) < 2) {
          linesPositions.push(x1, y1, z1, x2, y2, z2);
        }
      }
    }
    const lGeo = new THREE.BufferGeometry();
    lGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array(linesPositions), 3)
    );
    const lMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(activeProgram?.accent || '#7b84ff'),
      transparent: true,
      opacity: 0.05,
      blending: THREE.AdditiveBlending,
    });
    const lines = new THREE.LineSegments(lGeo, lMat);
    scene.add(lines);
    linesRef.current = lines;
    camera.position.z = 4;

    const animate = () => {
      animationIdRef.current = requestAnimationFrame(animate);
      particlesMesh.rotation.y += 0.0003;
      particlesMesh.rotation.x += 0.0002;
      lines.rotation.y += 0.0003;
      lines.rotation.x += 0.0002;
      renderer.render(scene, camera);
    };
    animate();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(animationIdRef.current);
      resizeObserver.disconnect();
      scene.clear();
      renderer.dispose();
    };
  }, [mounted]);

  return (
    <section
      ref={sectionRef}
      className="relative section overflow-hidden"
      style={{ background: 'var(--surface-2)' }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />
      <div className="absolute inset-0 z-[1] field-grid" />
      <div
        className="absolute w-[800px] h-[800px] rounded-full opacity-20 blur-[120px] pointer-events-none transition-transform duration-1000 z-[1]"
        style={{
          background: `radial-gradient(circle, ${
            activeProgram?.accent || '#7b84ff'
          }20, transparent 70%)`,
          left: mousePos.x - 400,
          top: mousePos.y - 400,
        }}
      />

      <div className="container-max relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="badge mb-8">
            <Zap size={14} />
            What We Offer
          </div>
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black mb-6 tracking-tight">
            Programs{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[var(--accent)] to-[var(--gold)]">
              & Services
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-muted max-w-3xl mx-auto">
            Comprehensive solutions designed to accelerate your career growth
            and technological innovation at every stage.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {programs.map((program) => (
            <motion.button
              key={program.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab(program.id)}
              className={`relative px-5 py-3 rounded-2xl font-semibold text-sm transition-all duration-300 ${
                activeTab === program.id ? 'text-white' : ''
              }`}
              style={
                activeTab === program.id
                  ? {
                      background: `linear-gradient(135deg, ${program.accent}, ${program.accent}dd)`,
                      boxShadow: `0 15px 40px -10px ${program.accent}40`,
                    }
                  : {
                      background: 'var(--surface)',
                      border: '1px solid var(--border)',
                      color: 'var(--text-muted)',
                    }
              }
            >
              <span className="flex items-center gap-2">
                <program.icon size={16} />
                {program.title}
              </span>
            </motion.button>
          ))}
        </div>

        <motion.div
          key={`info-${activeTab}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap items-center justify-center gap-6 mb-12 p-6 rounded-2xl surface"
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: `${activeProgram?.accent}15` }}
            >
              <Target size={20} style={{ color: activeProgram?.accent }} />
            </div>
            <div className="text-left">
              <p className="text-xs text-muted">Program</p>
              <p className="text-sm font-semibold">{activeProgram?.title}</p>
            </div>
          </div>
          <div
            className="w-px h-10 hidden sm:block"
            style={{ background: 'var(--border)' }}
          />
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: `${activeProgram?.accent}15` }}
            >
              <Award size={20} style={{ color: activeProgram?.accent }} />
            </div>
            <div className="text-left">
              <p className="text-xs text-muted">Available</p>
              <p className="text-sm font-semibold">{activeProgram?.stats}</p>
            </div>
          </div>
          <div
            className="w-px h-10 hidden sm:block"
            style={{ background: 'var(--border)' }}
          />
          <p className="text-sm text-muted max-w-md text-center sm:text-left">
            {activeProgram?.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="wait">
            {activeProgram?.courses.map((course, index) => (
              <motion.div
                key={course.name}
                initial={{ opacity: 0, y: 60, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -60, scale: 0.9 }}
                transition={{
                  delay: index * 0.05,
                  duration: 0.5,
                  type: 'spring',
                  stiffness: 100,
                }}
                whileHover={{ y: -8 }}
                onMouseEnter={() => setHoveredCourse(course.name)}
                onMouseLeave={() => setHoveredCourse(null)}
                className="group"
                style={{ perspective: '1000px' }}
              >
                <div className="card relative h-full p-6 flex flex-col">
                  <div
                    className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background: `radial-gradient(circle at 50% 0%, ${course.accent}15, transparent 50%)`,
                    }}
                  />

                  {course.featured && (
                    <div className="absolute -top-3 -right-3 z-20">
                      <span
                        className="badge flex items-center gap-1"
                        style={{
                          background: `linear-gradient(135deg, ${course.accent}, ${course.accent}dd)`,
                          color: '#fff',
                          borderColor: 'transparent',
                        }}
                      >
                        <Star size={12} />
                        Featured
                      </span>
                    </div>
                  )}

                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                    style={{
                      background: `linear-gradient(135deg, ${course.accent}15, ${course.accent}25)`,
                      border: `1px solid ${course.accent}30`,
                    }}
                  >
                    <course.icon size={24} style={{ color: course.accent }} />
                  </div>

                  <h3
                    className="text-lg font-bold mb-2"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {course.name}
                  </h3>
                  <p className="text-sm text-muted mb-6 flex-1">
                    {course.description}
                  </p>

                  <div className="space-y-2.5 mb-6">
                    <div
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs"
                      style={{ backgroundColor: `${course.accent}08` }}
                    >
                      <Clock size={14} style={{ color: course.accent }} />
                      <span className="text-muted">{course.duration}</span>
                    </div>
                    <div
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs"
                      style={{ backgroundColor: `${course.accent}08` }}
                    >
                      <TrendingUp size={14} style={{ color: course.accent }} />
                      <span className="text-muted">{course.level}</span>
                    </div>
                  </div>

                  <button
                    className="flex items-center gap-2 text-sm font-semibold mt-auto"
                    style={{ color: course.accent }}
                  >
                    Explore Program
                    <ArrowRight size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="ledger mb-8 mx-auto w-fit">
            <span className="ledger-index">04</span>
          </div>
          <div className="badge mb-6">
            <BookOpen size={16} />
            Not sure which program is right for you?
          </div>
          <button
            className="btn btn-primary text-lg px-8 py-4 gap-2"
            style={{
              background: `linear-gradient(135deg, ${activeProgram?.accent}, ${activeProgram?.accent}dd)`,
              color: '#fff',
            }}
          >
            <Send size={20} />
            Get Free Career Counseling
            <ArrowRight size={20} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
