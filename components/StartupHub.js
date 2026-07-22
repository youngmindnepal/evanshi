'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import {
  GitBranch,
  Users,
  Code2,
  Monitor,
  Clock,
  Star,
  ArrowRight,
  Play,
  Hexagon,
  Zap,
} from 'lucide-react';

const features = [
  {
    icon: GitBranch,
    title: 'Git Collaboration',
    description:
      'Work with Git and GitHub in a team environment, managing branches, pull requests, and code reviews.',
  },
  {
    icon: Users,
    title: 'Daily Standups',
    description:
      'Participate in daily agile standups, sprint planning, and retrospectives like in real tech companies.',
  },
  {
    icon: Code2,
    title: 'Code Reviews',
    description:
      'Receive constructive feedback on your code from senior developers and learn best practices.',
  },
  {
    icon: Monitor,
    title: 'Client Projects',
    description:
      'Build real applications for actual clients, adding production experience to your portfolio.',
  },
  {
    icon: Clock,
    title: 'Agile Methodology',
    description:
      'Experience scrum, kanban, and other agile frameworks used by top tech companies worldwide.',
  },
  {
    icon: Star,
    title: 'Portfolio Development',
    description:
      'Graduate with a strong portfolio of real projects that impress recruiters and hiring managers.',
  },
];

const projects = [
  {
    title: 'E-Commerce Platform',
    description:
      'Full-stack marketplace with payment integration, user authentication, and admin dashboard.',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    duration: '3 Months',
    team: '4 Developers',
  },
  {
    title: 'Healthcare App',
    description:
      'Patient management system with appointment scheduling, telemedicine, and EHR integration.',
    tech: ['Next.js', 'PostgreSQL', 'AWS', 'Socket.io'],
    duration: '4 Months',
    team: '5 Developers',
  },
  {
    title: 'FinTech Dashboard',
    description:
      'Real-time financial analytics platform with ML-powered insights and reporting.',
    tech: ['Vue.js', 'Python', 'FastAPI', 'TensorFlow'],
    duration: '4 Months',
    team: '3 Developers',
  },
  {
    title: 'EdTech Platform',
    description:
      'Interactive learning management system with live classes, assignments, and progress tracking.',
    tech: ['React', 'Django', 'PostgreSQL', 'WebRTC'],
    duration: '3 Months',
    team: '4 Developers',
  },
];

export default function InternshipExperience() {
  const [activeProject, setActiveProject] = useState(null);
  const canvasRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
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

    const particlesCount = 200;
    const posArray = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i += 3) {
      posArray[i] = (Math.random() - 0.5) * 12;
      posArray[i + 1] = (Math.random() - 0.5) * 8;
      posArray[i + 2] = (Math.random() - 0.5) * 4;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.025,
      color: new THREE.Color('#7b84ff'),
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particlesMesh = new THREE.Points(pGeo, pMat);
    scene.add(particlesMesh);
    camera.position.z = 4;

    let animationId;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      particlesMesh.rotation.y += 0.0002;
      particlesMesh.rotation.x += 0.0001;
      renderer.render(scene, camera);
    };
    animate();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      scene.clear();
      renderer.dispose();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative section overflow-hidden"
      style={{ background: 'var(--bg)' }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />
      <div className="absolute inset-0 z-[1] field-grid" />
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[120px] z-[1]"
        style={{
          background:
            'radial-gradient(circle, var(--accent-soft), transparent 70%)',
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
            Real Experience
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 tracking-tight">
            Internship{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[var(--accent)] to-[var(--gold)]">
              Experience
            </span>
          </h2>
          <p className="text-lg text-muted max-w-3xl mx-auto">
            Work on production applications, collaborate with senior developers,
            and build your professional portfolio
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="card group relative p-6 h-full"
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 shadow-lg"
                style={{
                  background: 'var(--accent)',
                  boxShadow: '0 10px 30px -10px var(--accent-soft)',
                }}
              >
                <feature.icon size={24} className="text-white" />
              </div>
              <h3
                className="text-lg font-bold mb-3"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {feature.title}
              </h3>
              <p className="text-sm text-muted">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mb-12">
          <div className="badge mb-8">
            <Play size={14} />
            Live Projects
          </div>
          <h3
            className="text-3xl sm:text-4xl font-bold mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Projects You'll{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[var(--accent)] to-[var(--gold)]">
              Work On
            </span>
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-20">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ scale: 1.02, y: -5 }}
              onMouseEnter={() => setActiveProject(index)}
              onMouseLeave={() => setActiveProject(null)}
              className="card group relative p-6 cursor-pointer"
            >
              <div
                className="absolute -top-3 -right-3 w-10 h-10 rounded-xl flex items-center justify-center rotate-12 group-hover:rotate-0 transition-transform"
                style={{ background: 'var(--accent)' }}
              >
                <span className="text-white font-bold text-sm">
                  {index + 1}
                </span>
              </div>
              <h4
                className="text-lg font-bold mb-3 pr-8"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {project.title}
              </h4>
              <p className="text-sm text-muted mb-5">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tech.map((tech) => (
                  <span key={tech} className="badge">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-6 text-xs text-muted">
                <span className="flex items-center gap-1.5">
                  <Clock size={14} style={{ color: 'var(--accent)' }} />
                  {project.duration}
                </span>
                <span className="flex items-center gap-1.5">
                  <Users size={14} style={{ color: 'var(--accent)' }} />
                  {project.team}
                </span>
              </div>
              <ArrowRight
                size={20}
                className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ color: 'var(--accent)' }}
              />
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-16">
          {[
            { value: '15+', label: 'Live Projects' },
            { value: '50+', label: 'Mentors' },
            { value: '100%', label: 'Remote Friendly' },
            { value: '200+', label: 'Interns Placed' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="card text-center p-5"
            >
              <div
                className="text-2xl sm:text-3xl font-black mb-1"
                style={{ color: 'var(--accent)' }}
              >
                {stat.value}
              </div>
              <div className="text-xs text-muted">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <div className="ledger mb-8 mx-auto w-fit">
            <span className="ledger-index">05</span>
          </div>
          <button className="btn btn-primary text-lg px-8 py-4 gap-2">
            Apply for Internship
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
