'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import * as THREE from 'three';
import {
  FiBook,
  FiCode,
  FiFolder,
  FiBriefcase,
  FiAward,
  FiTrendingUp,
  FiStar,
  FiArrowRight,
  FiCheck,
} from 'react-icons/fi';

const steps = [
  {
    icon: FiBook,
    title: 'Beginner',
    description: 'Start with fundamentals',
    details:
      'Learn programming basics, web technologies, and essential concepts',
    color: 'from-amber-500 to-amber-600',
    glowColor: '#d97706',
    duration: 'Month 1',
  },
  {
    icon: FiCode,
    title: 'Foundation',
    description: 'Build strong foundations',
    details: 'Deep dive into core technologies and best practices',
    color: 'from-amber-500 to-amber-700',
    glowColor: '#b45309',
    duration: 'Months 2-3',
  },
  {
    icon: FiFolder,
    title: 'Projects',
    description: 'Apply your knowledge',
    details: 'Build real-world projects and portfolio pieces',
    color: 'from-amber-600 to-amber-700',
    glowColor: '#92400e',
    duration: 'Months 3-4',
  },
  {
    icon: FiBriefcase,
    title: 'Internship',
    description: 'Gain industry experience',
    details: 'Work on live projects with mentorship',
    color: 'from-amber-600 to-amber-800',
    glowColor: '#78350f',
    duration: 'Months 4-6',
  },
  {
    icon: FiAward,
    title: 'Industry Experience',
    description: 'Master advanced skills',
    details: 'Handle complex projects and technical challenges',
    color: 'from-amber-700 to-amber-800',
    glowColor: '#451a03',
    duration: 'Months 6-8',
  },
  {
    icon: FiTrendingUp,
    title: 'Job Placement',
    description: 'Launch your career',
    details: 'Get placed in top tech companies',
    color: 'from-amber-700 to-amber-900',
    glowColor: '#78350f',
    duration: 'Month 9',
  },
  {
    icon: FiStar,
    title: 'Career Growth',
    description: 'Continuous advancement',
    details: 'Mentor others, lead projects, grow exponentially',
    color: 'from-amber-800 to-amber-950',
    glowColor: '#451a03',
    duration: 'Ongoing',
  },
];

// Inclined path SVG curve
const PathCurve = () => (
  <svg
    className="absolute inset-0 w-full h-full pointer-events-none"
    viewBox="0 0 1200 600"
    preserveAspectRatio="none"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Main curved path */}
    <motion.path
      d="M 50 500 C 200 450, 300 350, 400 300 C 500 250, 550 200, 650 150 C 750 100, 850 80, 950 60 C 1050 40, 1150 30, 1180 25"
      stroke="url(#pathGradient)"
      strokeWidth="3"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 2, ease: 'easeInOut' }}
    />
    {/* Glow path underneath */}
    <motion.path
      d="M 50 500 C 200 450, 300 350, 400 300 C 500 250, 550 200, 650 150 C 750 100, 850 80, 950 60 C 1050 40, 1150 30, 1180 25"
      stroke="url(#pathGlow)"
      strokeWidth="8"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 0.3 }}
      viewport={{ once: true }}
      transition={{ duration: 2, ease: 'easeInOut', delay: 0.2 }}
    />
    <defs>
      <linearGradient id="pathGradient" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#fbbf24" />
        <stop offset="50%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#78350f" />
      </linearGradient>
      <linearGradient id="pathGlow" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.6" />
        <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#78350f" stopOpacity="0.2" />
      </linearGradient>
    </defs>
  </svg>
);

export default function LearningPath() {
  const [activeStep, setActiveStep] = useState(null);
  const [hoveredStep, setHoveredStep] = useState(null);
  const canvasRef = useRef(null);
  const sectionRef = useRef(null);

  // Three.js particle effect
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

    // Amber/Gold particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 200;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i += 3) {
      posArray[i] = (Math.random() - 0.5) * 10;
      posArray[i + 1] = (Math.random() - 0.5) * 10;
      posArray[i + 2] = (Math.random() - 0.5) * 5;
    }

    particlesGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(posArray, 3)
    );

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.03,
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particlesMesh = new THREE.Points(
      particlesGeometry,
      particlesMaterial
    );
    scene.add(particlesMesh);

    camera.position.z = 3;

    let animationId;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      particlesMesh.rotation.x += 0.0003;
      particlesMesh.rotation.y += 0.0004;
      particlesMesh.rotation.z += 0.0001;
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

  // Get position styles for step connectors along the inclined path
  const getStepPosition = (index, total) => {
    const startY = 90; // bottom percentage
    const endY = 8; // top percentage
    const y = startY - ((startY - endY) * index) / (total - 1);
    const x = 5 + (90 * index) / (total - 1);
    return { top: `${y}%`, left: `${x}%` };
  };

  return (
    <section
      ref={sectionRef}
      className="relative section-padding bg-gradient-to-br from-amber-50 via-white to-orange-50 overflow-hidden"
    >
      {/* Three.js Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 opacity-30" />

      {/* Background Orbs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-400/10 rounded-full blur-[120px] animate-pulse z-[1]" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px] animate-pulse animation-delay-1000 z-[1]" />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-300/10 rounded-full blur-[150px] z-[1]" />

      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 z-[1] opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, #92400e 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="container-max relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-semibold bg-amber-100 text-amber-700 border border-amber-200 mb-6">
            Your Journey
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Learning{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-500 to-amber-700">
              Path
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            A structured roadmap from beginner to industry professional,
            designed to accelerate your career growth.
          </p>
        </motion.div>

        {/* Animated Inclined Path with Steps */}
        <div className="relative hidden lg:block">
          {/* Curved Path Background */}
          <div className="relative h-[600px] w-full max-w-5xl mx-auto">
            <PathCurve />

            {/* Floating steps along the inclined path */}
            {steps.map((step, index) => {
              const position = getStepPosition(index, steps.length);
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: 0.5 + index * 0.2,
                    duration: 0.6,
                    type: 'spring',
                  }}
                  onMouseEnter={() => {
                    setActiveStep(index);
                    setHoveredStep(index);
                  }}
                  onMouseLeave={() => {
                    setActiveStep(null);
                    setHoveredStep(null);
                  }}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 z-20"
                  style={position}
                >
                  {/* Connection line to curve */}
                  <div className="absolute top-1/2 left-1/2 w-8 h-px bg-gradient-to-r from-amber-400/0 via-amber-400/50 to-amber-400/0 transform -translate-y-1/2 -translate-x-full -rotate-[20deg]" />

                  {/* Step Node */}
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    animate={
                      hoveredStep === index
                        ? {
                            boxShadow: `0 0 30px ${step.glowColor}40`,
                          }
                        : {}
                    }
                    className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center cursor-pointer transition-all duration-300 shadow-lg`}
                  >
                    <step.icon className="w-6 h-6 text-white" />
                    <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-white border-2 border-amber-500 text-amber-600 text-[10px] font-bold flex items-center justify-center shadow-sm">
                      {index + 1}
                    </span>
                  </motion.div>

                  {/* Tooltip on hover */}
                  {activeStep === index && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute top-full mt-3 left-1/2 transform -translate-x-1/2 w-48 p-4 rounded-xl bg-white/95 backdrop-blur-xl border border-amber-200 shadow-2xl"
                    >
                      <p className="text-gray-900 font-bold text-sm mb-1">
                        {step.title}
                      </p>
                      <p className="text-gray-600 text-xs mb-2">
                        {step.description}
                      </p>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 text-[10px] border border-amber-200">
                        {step.duration}
                      </span>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}

            {/* Start & End Labels */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.5 }}
              className="absolute bottom-[8%] left-[2%] text-amber-600/60 text-sm font-medium"
            >
              Start
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.5 }}
              className="absolute top-[3%] right-[2%] text-amber-600/60 text-sm font-medium flex items-center gap-2"
            >
              <FiStar className="w-4 h-4" />
              Career Success
            </motion.div>
          </div>
        </div>

        {/* Mobile/Tablet Card Grid (hidden on desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:hidden gap-6 mt-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="relative rounded-2xl p-6 bg-white border border-gray-200 hover:border-amber-300 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-4">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center flex-shrink-0 shadow-md`}
                >
                  <step.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <span className="text-xs text-amber-600 font-semibold uppercase tracking-wider">
                    Step {index + 1}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900">
                    {step.title}
                  </h3>
                </div>
              </div>
              <p className="text-gray-600 text-sm mb-3">{step.details}</p>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs border border-amber-200">
                <FiCheck className="w-3 h-3" />
                {step.duration}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {[
            { value: '7', label: 'Career Stages' },
            { value: '9+', label: 'Months of Learning' },
            { value: '100%', label: 'Placement Support' },
            { value: '∞', label: 'Growth Potential' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="text-center p-6 rounded-2xl bg-white border border-gray-200 hover:border-amber-300 hover:shadow-lg transition-all duration-300"
            >
              <div className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-500 to-amber-700 mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600 text-sm font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="w-32 h-px bg-gradient-to-r from-transparent via-amber-300 to-transparent mx-auto mb-8" />
          <p className="text-gray-600 mb-6 text-lg">
            Ready to take the first step?
          </p>
          <button className="group inline-flex items-center gap-2 px-12 py-5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold text-lg hover:from-amber-600 hover:to-amber-700 transition-all duration-300 shadow-lg hover:shadow-xl">
            Start Your Journey Today
            <FiTrendingUp className="group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
