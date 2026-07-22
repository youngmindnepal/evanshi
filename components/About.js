'use client';

import { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from 'framer-motion';
import * as THREE from 'three';
import {
  FiTarget,
  FiEye,
  FiHeart,
  FiTrendingUp,
  FiUsers,
  FiShield,
  FiArrowRight,
  FiChevronDown,
  FiZap,
  FiClock,
  FiGlobe,
  FiPlay,
  FiStar,
  FiHexagon,
} from 'react-icons/fi';
import Link from 'next/link';
import Image from 'next/image';

const stats = [
  {
    year: '2019',
    title: 'Founded',
    description:
      'Started with a vision to bridge the gap between academia and industry',
    icon: FiZap,
    highlight: 'The Beginning',
    color: '#fef099',
  },
  {
    year: '2020',
    title: 'First 100 Students',
    description: 'Launched full stack development program with 100% placement',
    icon: FiUsers,
    highlight: '100% Placed',
    color: '#f5d062',
  },
  {
    year: '2021',
    title: 'Expanded to AI/ML',
    description: 'Added cutting-edge AI and Machine Learning programs',
    icon: FiTrendingUp,
    highlight: 'New Domains',
    color: '#e3b64a',
  },
  {
    year: '2022',
    title: '500+ Placements',
    description: 'Crossed 500 successful placements in top tech companies',
    icon: FiGlobe,
    highlight: '500+ Jobs',
    color: '#c4922e',
  },
  {
    year: '2023',
    title: 'Startup Incubator',
    description: 'Launched startup incubator, funded 10+ student startups',
    icon: FiTarget,
    highlight: '10+ Funded',
    color: '#a3721c',
  },
  {
    year: '2024',
    title: '5000+ Alumni',
    description: 'Growing community of 5000+ successful tech professionals',
    icon: FiClock,
    highlight: 'Growing',
    color: '#7a500d',
  },
];

const values = [
  {
    icon: FiTarget,
    title: 'Excellence',
    description:
      'We strive for excellence in everything we do, from curriculum design to student support.',
    gradient: 'from-gold-400 to-gold-600',
  },
  {
    icon: FiUsers,
    title: 'Student First',
    description:
      'Every decision we make starts with how it benefits our students and their career growth.',
    gradient: 'from-gold-400 to-amber-600',
  },
  {
    icon: FiTrendingUp,
    title: 'Innovation',
    description:
      'We constantly evolve our teaching methods and curriculum to stay ahead of industry trends.',
    gradient: 'from-gold-500 to-yellow-600',
  },
  {
    icon: FiHeart,
    title: 'Community',
    description:
      'Building a supportive community where students help each other grow and succeed together.',
    gradient: 'from-gold-400 to-amber-500',
  },
  {
    icon: FiShield,
    title: 'Integrity',
    description:
      'Transparent communication and ethical practices are the foundation of our institution.',
    gradient: 'from-gold-500 to-gold-700',
  },
  {
    icon: FiEye,
    title: 'Vision',
    description:
      'Preparing students not just for jobs, but for long-term successful careers in technology.',
    gradient: 'from-gold-600 to-gold-800',
  },
];

const teamMembers = [
  { name: 'Rajesh Kumar', role: 'Founder & CEO', image: '/team/ceo.jpg' },
  {
    name: 'Priya Sharma',
    role: 'Head of Training',
    image: '/team/training.jpg',
  },
  { name: 'Amit Patel', role: 'Technical Director', image: '/team/tech.jpg' },
  { name: 'Neha Gupta', role: 'Career Coach', image: '/team/coach.jpg' },
];

// Animated 3D rotating ring
const AnimatedRing = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    });

    renderer.setSize(600, 600);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Create torus ring
    const ringGeometry = new THREE.TorusGeometry(2, 0.03, 16, 100);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0xe3b64a,
      transparent: true,
      opacity: 0.4,
    });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);

    // Second ring
    const ring2Geometry = new THREE.TorusGeometry(2.2, 0.02, 16, 100);
    const ring2Material = new THREE.MeshBasicMaterial({
      color: 0xc4922e,
      transparent: true,
      opacity: 0.2,
    });
    const ring2 = new THREE.Mesh(ring2Geometry, ring2Material);
    ring2.rotation.x = Math.PI / 3;

    // Particles around ring
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 100;
    const posArray = new Float32Array(particlesCount * 3);
    const radius = 2;

    for (let i = 0; i < particlesCount; i++) {
      const angle = (i / particlesCount) * Math.PI * 2;
      posArray[i * 3] = Math.cos(angle) * radius;
      posArray[i * 3 + 1] = Math.sin(angle) * radius;
      posArray[i * 3 + 2] = 0;
    }

    particlesGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(posArray, 3)
    );
    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.05,
      color: 0xfef099,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particlesGeometry, particlesMaterial);

    const group = new THREE.Group();
    group.add(ring);
    group.add(ring2);
    group.add(particles);
    scene.add(group);

    camera.position.z = 5;

    let animationId;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      group.rotation.x += 0.003;
      group.rotation.y += 0.005;
      group.rotation.z += 0.002;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      scene.clear();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-[600px] h-[600px] max-w-full max-h-full"
      style={{ width: '100%', height: '100%' }}
    />
  );
};

export default function About() {
  const [activeTimeline, setActiveTimeline] = useState(null);
  const [expandedValue, setExpandedValue] = useState(null);
  const [activeTeamMember, setActiveTeamMember] = useState(null);
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [0.8, 1]);

  // Floating hexagons data
  const hexagons = [
    { left: '5%', top: '10%', delay: 0, size: 40 },
    { left: '90%', top: '15%', delay: 1.5, size: 50 },
    { left: '15%', top: '80%', delay: 0.8, size: 35 },
    { left: '80%', top: '70%', delay: 2, size: 45 },
    { left: '50%', top: '5%', delay: 1.2, size: 30 },
    { left: '40%', top: '90%', delay: 0.5, size: 55 },
    { left: '70%', top: '40%', delay: 1.8, size: 38 },
    { left: '25%', top: '50%', delay: 2.5, size: 42 },
  ];

  // Hexagon background component
  const HexagonBackground = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {hexagons.map((hex, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: hex.left, top: hex.top }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 60, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 6 + i,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: hex.delay,
          }}
        >
          <FiHexagon
            size={hex.size}
            className="text-gold-400/8"
            strokeWidth={1}
          />
        </motion.div>
      ))}
    </div>
  );

  return (
    <section
      ref={sectionRef}
      className="relative section-padding overflow-hidden"
      style={{ backgroundColor: 'rgba(25, 65, 119, 0.95)' }}
    >
      {/* Animated Hexagon Background */}
      <HexagonBackground />

      {/* Background Orbs */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-gold-400/5 rounded-full blur-[150px] animate-pulse z-0" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-[150px] animate-pulse animation-delay-1000 z-0" />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold-300/3 rounded-full blur-[180px] z-0" />

      <motion.div
        style={{ opacity, scale }}
        className="container-max relative z-10"
      >
        {/* Section Header with 3D Ring */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          {/* 3D Ring */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, type: 'spring' }}
            className="relative w-64 h-64 mx-auto mb-8"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <AnimatedRing />
            </div>
            {/* Center content */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="w-20 h-20 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-gold-lg"
              >
                <FiStar className="w-10 h-10 text-white" />
              </motion.div>
            </div>
          </motion.div>

          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold bg-gold-400/10 text-gold-400 border border-gold-400/20 mb-6 backdrop-blur-sm"
          >
            <FiZap className="w-4 h-4" />
            About Us
          </motion.span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            About{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-gold-200 to-gold-400">
              EVANSHI SOLUTION
            </span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            We're not just a training institute — we're a complete ecosystem for
            learning, innovation, and professional growth.
          </p>
        </motion.div>

        {/* Vision & Mission - Side by side with connecting line */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24 relative">
          {/* Connecting line on desktop */}
          <div className="hidden lg:block absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-0">
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5 }}
              className="w-px h-40 bg-gradient-to-b from-gold-400/0 via-gold-400/50 to-gold-400/0 origin-top"
            />
          </div>

          {[
            {
              icon: FiEye,
              title: 'Our Vision',
              description:
                "To become the world's most trusted platform for technology education and career transformation, where every aspiring technologist can realize their full potential.",
            },
            {
              icon: FiTarget,
              title: 'Our Mission',
              description:
                'To provide accessible, industry-relevant technology education that combines theoretical knowledge with hands-on experience and direct pathways to rewarding careers.',
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-gold-400/20 to-gold-600/10 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative h-full p-8 lg:p-12 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 group-hover:border-gold-400/30 transition-all duration-500">
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center mb-6 shadow-lg shadow-gold-400/20"
                >
                  <item.icon className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                  {item.title}
                </h3>
                <p className="text-white/70 text-lg leading-relaxed">
                  {item.description}
                </p>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 1 }}
                  className="mt-6 h-px bg-gradient-to-r from-gold-400/50 to-transparent"
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Core Values - Hexagonal Grid */}
        <div className="mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold bg-gold-400/10 text-gold-400 border border-gold-400/20 mb-6 backdrop-blur-sm">
              <FiStar className="w-4 h-4" />
              What Drives Us
            </span>
            <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Our Core Values
            </h3>
            <p className="text-white/60 max-w-2xl mx-auto">
              Click on any value to learn more
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: 'spring' }}
                whileHover={{ y: -8 }}
                onClick={() =>
                  setExpandedValue(expandedValue === index ? null : index)
                }
                className="group relative cursor-pointer"
              >
                <div
                  className={`absolute -inset-0.5 bg-gradient-to-br ${value.gradient} rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-500`}
                />
                <div
                  className={`relative p-8 rounded-2xl bg-white/5 backdrop-blur-sm border transition-all duration-300 ${
                    expandedValue === index
                      ? 'border-gold-400/40 shadow-xl shadow-gold-400/10'
                      : 'border-white/10 group-hover:border-gold-400/30'
                  }`}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <motion.div
                      whileHover={{ rotate: 180 }}
                      transition={{ duration: 0.5 }}
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${value.gradient} flex items-center justify-center flex-shrink-0 shadow-lg`}
                    >
                      <value.icon className="w-6 h-6 text-white" />
                    </motion.div>
                    <h4 className="text-xl font-bold text-white flex-1">
                      {value.title}
                    </h4>
                    <motion.div
                      animate={{ rotate: expandedValue === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <FiChevronDown className="w-5 h-5 text-gold-400" />
                    </motion.div>
                  </div>
                  <p className="text-white/60 text-sm leading-relaxed">
                    {value.description}
                  </p>
                  <AnimatePresence>
                    {expandedValue === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 pt-4 border-t border-white/10">
                          <div className="grid grid-cols-2 gap-3">
                            {[
                              'Quality First',
                              'Innovation',
                              'Results Driven',
                              'Excellence',
                            ].map((item, i) => (
                              <div
                                key={i}
                                className="flex items-center gap-2 text-sm text-white/60"
                              >
                                <div className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                                {item}
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Interactive Timeline */}
        <div className="mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold bg-gold-400/10 text-gold-400 border border-gold-400/20 mb-6 backdrop-blur-sm">
              <FiClock className="w-4 h-4" />
              Milestones
            </span>
            <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Our Journey
            </h3>
          </motion.div>
          <div className="relative max-w-4xl mx-auto">
            {/* Animated timeline line */}
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-gold-400 via-gold-500 to-gold-800 hidden lg:block origin-top"
            />

            <div className="space-y-8 lg:space-y-0">
              {stats.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  onMouseEnter={() => setActiveTimeline(index)}
                  onMouseLeave={() => setActiveTimeline(null)}
                  className={`flex items-center gap-8 lg:gap-0 ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  } lg:mb-12 relative`}
                >
                  <div
                    className={`flex-1 ${
                      index % 2 === 0
                        ? 'lg:pr-16 lg:text-right'
                        : 'lg:pl-16 lg:text-left'
                    }`}
                  >
                    <motion.div
                      whileHover={{ scale: 1.03 }}
                      className={`relative rounded-2xl p-6 border transition-all duration-300 cursor-pointer ${
                        activeTimeline === index
                          ? 'bg-white/10 border-gold-400/40 shadow-xl shadow-gold-400/10'
                          : 'bg-white/5 border-white/10 hover:border-gold-400/30'
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-3 flex-row-reverse lg:flex-row justify-end lg:justify-start">
                        <motion.span
                          animate={{
                            backgroundColor:
                              activeTimeline === index
                                ? 'rgba(227,182,74,0.3)'
                                : 'rgba(227,182,74,0.1)',
                          }}
                          className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border border-gold-400/30 text-gold-400"
                        >
                          {item.year}
                        </motion.span>
                        {activeTimeline === index && (
                          <motion.span
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-xs font-semibold text-gold-400"
                          >
                            {item.highlight}
                          </motion.span>
                        )}
                      </div>
                      <h4 className="text-lg font-bold text-white mb-2">
                        {item.title}
                      </h4>
                      <p className="text-white/70 text-sm leading-relaxed">
                        {item.description}
                      </p>
                      <AnimatePresence>
                        {activeTimeline === index && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-3 pt-3 border-t border-white/10 flex items-center gap-2 text-gold-400">
                              <item.icon className="w-4 h-4" />
                              <span className="text-xs font-medium">
                                {item.highlight}
                              </span>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  </div>
                  <motion.div
                    animate={{
                      scale: activeTimeline === index ? 1.4 : 1,
                      boxShadow:
                        activeTimeline === index
                          ? `0 0 30px ${item.color}40`
                          : `0 0 10px ${item.color}20`,
                    }}
                    className="hidden lg:flex items-center justify-center relative z-10"
                  >
                    <div
                      className="w-4 h-4 rounded-full ring-4"
                      style={{
                        background: `linear-gradient(135deg, ${item.color}, ${item.color}dd)`,
                        ringColor: 'rgba(25, 65, 119, 0.95)',
                      }}
                    />
                  </motion.div>
                  <div className="flex-1 lg:opacity-0" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold bg-gold-400/10 text-gold-400 border border-gold-400/20 mb-6 backdrop-blur-sm">
              <FiUsers className="w-4 h-4" />
              Our Team
            </span>
            <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Meet the Leaders
            </h3>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                onMouseEnter={() => setActiveTeamMember(index)}
                onMouseLeave={() => setActiveTeamMember(null)}
                className="group relative text-center"
              >
                <div className="absolute -inset-2 bg-gradient-to-br from-gold-400/20 to-transparent rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-gold-400/20 to-gold-600/10 border-2 border-gold-400/20 group-hover:border-gold-400 group-hover:shadow-gold transition-all duration-300 overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h4 className="font-bold text-white group-hover:text-gold-400 transition-colors">
                  {member.name}
                </h4>
                <p className="text-sm text-white/60">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="relative inline-block max-w-2xl w-full">
            <div className="absolute inset-0 bg-gradient-to-r from-gold-400/20 to-gold-600/10 rounded-3xl blur-2xl" />
            <div className="relative p-12 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-gold"
              >
                <FiPlay className="w-8 h-8 text-white ml-1" />
              </motion.div>
              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                Ready to Start Your Journey?
              </h3>
              <p className="text-white/70 mb-8 max-w-xl mx-auto">
                Join 5000+ students who have transformed their careers with
                EVANSHI SOLUTION.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/programs" className="btn-primary group text-lg">
                  Explore Programs
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/contact"
                  className="px-8 py-4 rounded-full border-2 border-gold-400/30 text-gold-400 font-semibold text-lg
                             hover:bg-gold-400/10 hover:border-gold-400/60 transition-all duration-300 inline-flex items-center justify-center gap-2 backdrop-blur-sm"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
