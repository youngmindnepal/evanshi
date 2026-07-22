'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';
import {
  FiClock,
  FiAward,
  FiFolder,
  FiUser,
  FiArrowRight,
  FiX,
  FiStar,
  FiUsers,
  FiCheck,
  FiDownload,
  FiBookmark,
  FiPlay,
  FiBarChart2,
  FiZap,
  FiTarget,
  FiTrendingUp,
} from 'react-icons/fi';
import Image from 'next/image';

const courses = [
  {
    title: 'Full Stack Development',
    duration: '6 Months',
    level: 'Beginner to Advanced',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'AWS', 'Docker'],
    mentor: 'Rahul Sharma',
    mentorAvatar: '/team/mentor1.jpg',
    projects: 12,
    students: 1250,
    rating: 4.9,
    certificate: true,
    price: '₹49,999',
    featured: true,
    color: 'from-violet-500 to-purple-700',
    accent: '#8B5CF6',
    image: '/courses/fullstack.jpg',
    syllabus: [
      'Web Fundamentals (HTML, CSS, JavaScript)',
      'React.js & Modern Frontend',
      'Node.js & Express Backend',
      'Database Design & Management',
      'RESTful API Development',
      'Authentication & Security',
      'Cloud Deployment (AWS)',
      'Docker & Containerization',
      'Testing & Debugging',
      'Performance Optimization',
      'Capstone Project',
      'Interview Preparation',
    ],
    stats: { label: 'Placement Rate', value: '94%' },
  },
  {
    title: 'UI/UX Design Professional',
    duration: '4 Months',
    level: 'Beginner',
    technologies: ['Figma', 'Adobe XD', 'Sketch', 'Principle'],
    mentor: 'Priya Patel',
    mentorAvatar: '/team/mentor2.jpg',
    projects: 8,
    students: 850,
    rating: 4.8,
    certificate: true,
    price: '₹34,999',
    featured: false,
    color: 'from-emerald-500 to-teal-700',
    accent: '#10B981',
    image: '/courses/uidesign.jpg',
    syllabus: [
      'Design Thinking & Principles',
      'User Research Methods',
      'Information Architecture',
      'Wireframing & Prototyping',
      'Visual Design Fundamentals',
      'Design Systems Creation',
      'Micro-interactions',
      'Usability Testing',
      'Mobile App Design',
      'Web Application Design',
      'Portfolio Building',
      'Client Project',
    ],
    stats: { label: 'Avg Salary Hike', value: '65%' },
  },
  {
    title: 'AI & Machine Learning',
    duration: '6 Months',
    level: 'Intermediate',
    technologies: ['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn'],
    mentor: 'Arjun Mehta',
    mentorAvatar: '/team/mentor3.jpg',
    projects: 10,
    students: 980,
    rating: 4.9,
    certificate: true,
    price: '₹59,999',
    featured: true,
    color: 'from-cyan-500 to-blue-700',
    accent: '#06B6D4',
    image: '/courses/aiml.jpg',
    syllabus: [
      'Python for Data Science',
      'Mathematics for ML',
      'Supervised Learning',
      'Unsupervised Learning',
      'Deep Learning Fundamentals',
      'Computer Vision',
      'Natural Language Processing',
      'Model Deployment',
      'MLOps Practices',
      'Cloud AI Services',
      'Capstone Project',
      'Industry Case Studies',
    ],
    stats: { label: 'Hiring Partners', value: '50+' },
  },
  {
    title: 'DevOps Engineering',
    duration: '5 Months',
    level: 'Intermediate',
    technologies: ['Docker', 'Kubernetes', 'Jenkins', 'Terraform'],
    mentor: 'Sneha Reddy',
    mentorAvatar: '/team/mentor4.jpg',
    projects: 8,
    students: 720,
    rating: 4.7,
    certificate: true,
    price: '₹44,999',
    featured: false,
    color: 'from-orange-500 to-red-700',
    accent: '#F97316',
    image: '/courses/devops.jpg',
    syllabus: [
      'Linux Administration',
      'Networking Fundamentals',
      'Docker & Containerization',
      'Kubernetes Orchestration',
      'CI/CD Pipelines',
      'Infrastructure as Code',
      'Monitoring & Logging',
      'Security Best Practices',
      'Cloud Platforms (AWS)',
      'Site Reliability Engineering',
      'Disaster Recovery',
      'Final Project',
    ],
    stats: { label: 'Avg Salary', value: '₹12L' },
  },
];

// Pre-computed particle data to avoid hydration mismatch
const particleData = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: (i * 23 + 7) % 100,
  duration: 3 + ((i * 5) % 4),
  delay: (i * 7) % 5,
}));

const LiquidShape = ({ color }) => (
  <svg
    viewBox="0 0 200 200"
    className="absolute inset-0 w-full h-full opacity-10"
  >
    <path
      d="M45.3,-62.5C57.4,-53.2,65.1,-37.4,71.1,-20.6C77.1,-3.8,81.4,14,75.6,27.8C69.8,41.6,53.9,51.4,37.7,59.1C21.5,66.8,5,72.4,-11.6,70.6C-28.2,68.8,-44.9,59.6,-56.5,46.5C-68.1,33.4,-74.6,16.4,-73.1,0.9C-71.6,-14.6,-62.1,-29.3,-49.6,-38.7C-37.1,-48.1,-21.6,-52.2,-5.5,-55.1C10.6,-58,21.2,-59.7,35.4,-56.5C49.6,-53.3,33.2,-71.8,45.3,-62.5Z"
      transform="translate(100 100)"
      fill={color}
    >
      <animateTransform
        attributeName="transform"
        type="rotate"
        from="0 100 100"
        to="360 100 100"
        dur="20s"
        repeatCount="indefinite"
      />
    </path>
  </svg>
);

const GeometricPattern = () => (
  <div className="absolute inset-0 opacity-[0.03]">
    <div
      className="absolute inset-0"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        backgroundSize: '60px 60px',
      }}
    />
  </div>
);

const CounterParticle = ({ data }) => {
  return (
    <div
      className="absolute w-1 h-1 rounded-full bg-current"
      style={{
        left: `${data.left}%`,
        animation: `particleFloat ${data.duration}s ${data.delay}s infinite linear`,
        opacity: 0.3,
      }}
    />
  );
};

export default function FeaturedCourses() {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [bookmarked, setBookmarked] = useState([]);
  const [hoveredCard, setHoveredCard] = useState(null);
  const canvasRef = useRef(null);

  // Three.js Hexagonal Grid Effect
  useEffect(() => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    });

    const container = canvasRef.current?.parentElement;
    if (!container) return;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      renderer.setSize(rect.width, rect.height);
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
    };
    updateSize();

    // Create hexagonal grid
    const hexGeometry = new THREE.CylinderGeometry(0.15, 0.15, 0.02, 6);
    const hexMaterial = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.15,
      wireframe: true,
    });

    const hexagons = [];
    const rows = 8;
    const cols = 8;

    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        const hex = new THREE.Mesh(hexGeometry, hexMaterial);
        hex.position.x = (j - cols / 2) * 0.35;
        hex.position.y = (i - rows / 2) * 0.4;
        hex.position.z = -1;
        hex.userData = {
          baseY: hex.position.y,
          speed: 0.5 + Math.random() * 1.5,
          amplitude: 0.05 + Math.random() * 0.15,
          phase: Math.random() * Math.PI * 2,
        };
        scene.add(hex);
        hexagons.push(hex);
      }
    }

    camera.position.z = 3;

    let animationId;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const time = Date.now() * 0.001;

      hexagons.forEach((hex) => {
        hex.position.y =
          hex.userData.baseY +
          Math.sin(time * hex.userData.speed + hex.userData.phase) *
            hex.userData.amplitude;
        hex.rotation.z += 0.002;
      });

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

  const toggleBookmark = (index, e) => {
    e.stopPropagation();
    setBookmarked((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <section className="relative py-24 bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 overflow-hidden">
      {/* Three.js Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />

      {/* Background Layers */}
      <GeometricPattern />

      {/* Animated Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-[128px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[128px] animate-pulse animation-delay-1000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[150px] animate-spin-slow" />

      {/* Floating Particles */}
      <div className="absolute inset-0 z-[1]">
        {particleData.map((particle) => (
          <CounterParticle key={particle.id} data={particle} />
        ))}
      </div>

      <div className="container-max relative z-10 px-4">
        {/* Section Header - Neubrutalism Style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 mb-8"
          >
            <FiZap className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-medium text-white/80 tracking-wide">
              Industry-Leading Programs
            </span>
          </motion.div>

          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white mb-6 tracking-tight">
            Master the{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Future
              </span>
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 200 20"
              >
                <path
                  d="M0 10 Q 50 20, 100 10 Q 150 0, 200 10"
                  fill="none"
                  stroke="url(#gradient)"
                  strokeWidth="3"
                  className="opacity-50"
                />
                <defs>
                  <linearGradient id="gradient">
                    <stop offset="0%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#06B6D4" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
            Accelerate your career with cutting-edge curriculum designed by
            industry veterans
          </p>
        </motion.div>

        {/* Course Cards - Brutalist Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.15,
                type: 'spring',
                stiffness: 100,
                damping: 15,
              }}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              className="group cursor-pointer perspective-1000"
              onClick={() => setSelectedCourse(course)}
            >
              <motion.div
                whileHover={{
                  rotateY: 5,
                  rotateX: -5,
                  scale: 1.02,
                }}
                className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden transition-all duration-500 hover:border-white/20 hover:bg-white/10 h-full flex flex-col"
                style={{
                  boxShadow:
                    hoveredCard === index
                      ? `0 20px 60px -20px ${course.accent}40, 0 0 0 1px ${course.accent}20 inset`
                      : '0 4px 20px -10px rgba(0,0,0,0.3)',
                }}
              >
                {/* Card Glow Effect */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${course.accent}20, transparent 70%)`,
                  }}
                />

                {/* Image Container - With Clipping Mask */}
                <div className="relative h-52 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-900 z-10" />
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />

                  {/* Top Bar */}
                  <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-20">
                    <motion.span
                      whileHover={{ scale: 1.05 }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold backdrop-blur-xl border`}
                      style={{
                        backgroundColor: `${course.accent}20`,
                        borderColor: `${course.accent}40`,
                        color: course.accent,
                      }}
                    >
                      {course.level}
                    </motion.span>

                    {course.featured && (
                      <motion.span
                        animate={{ rotate: [0, 5, -5, 0] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-gradient-to-r from-amber-400 to-orange-400 text-slate-900"
                      >
                        <FiZap className="w-3 h-3" />
                        HOT
                      </motion.span>
                    )}
                  </div>

                  {/* Mentor & Duration */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-20">
                    <div className="flex items-center gap-2">
                      <div className="relative w-10 h-10 rounded-xl border-2 border-white/30 overflow-hidden backdrop-blur-sm">
                        <Image
                          src={course.mentorAvatar}
                          alt={course.mentor}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="text-white">
                        <p className="text-xs font-medium leading-tight">
                          {course.mentor}
                        </p>
                        <p className="text-[10px] text-white/60">Lead Mentor</p>
                      </div>
                    </div>
                    <span className="px-3 py-1.5 rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 text-white text-xs font-bold">
                      {course.duration}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1 relative">
                  <LiquidShape color={course.accent} />

                  <div className="relative z-10">
                    <h3 className="text-lg font-bold text-white mb-3 leading-snug">
                      {course.title}
                    </h3>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-3 gap-2 mb-4">
                      <div className="text-center p-2 rounded-xl bg-white/5 border border-white/5">
                        <FiStar className="w-4 h-4 text-amber-400 mx-auto mb-1" />
                        <span className="text-xs font-bold text-white block">
                          {course.rating}
                        </span>
                        <span className="text-[10px] text-white/40">
                          Rating
                        </span>
                      </div>
                      <div className="text-center p-2 rounded-xl bg-white/5 border border-white/5">
                        <FiFolder className="w-4 h-4 text-cyan-400 mx-auto mb-1" />
                        <span className="text-xs font-bold text-white block">
                          {course.projects}
                        </span>
                        <span className="text-[10px] text-white/40">
                          Projects
                        </span>
                      </div>
                      <div className="text-center p-2 rounded-xl bg-white/5 border border-white/5">
                        <FiUsers className="w-4 h-4 text-purple-400 mx-auto mb-1" />
                        <span className="text-xs font-bold text-white block">
                          {course.students / 1000}k
                        </span>
                        <span className="text-[10px] text-white/40">
                          Students
                        </span>
                      </div>
                    </div>

                    {/* Key Stat */}
                    <div className="mb-4 p-3 rounded-2xl bg-white/5 border border-white/10">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-white/60">
                          {course.stats.label}
                        </span>
                        <span className="text-lg font-black bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                          {course.stats.value}
                        </span>
                      </div>
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {course.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg text-[10px] font-medium border backdrop-blur-sm"
                          style={{
                            backgroundColor: `${course.accent}10`,
                            borderColor: `${course.accent}30`,
                            color: course.accent,
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                      {course.technologies.length > 3 && (
                        <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white/50 text-[10px] font-medium">
                          +{course.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    <div className="flex-1" />

                    {/* Price & Actions */}
                    <div className="flex items-end justify-between pt-4 border-t border-white/10">
                      <div>
                        <p className="text-[10px] text-white/40 uppercase tracking-wider mb-1">
                          Price
                        </p>
                        <p className="text-xl font-black text-white">
                          {course.price}
                        </p>
                      </div>

                      <div className="flex gap-2">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-4 py-2.5 rounded-xl font-bold text-sm text-white"
                          style={{
                            background: `linear-gradient(135deg, ${course.accent}, ${course.accent}dd)`,
                            boxShadow: `0 10px 30px -10px ${course.accent}60`,
                          }}
                        >
                          <FiPlay className="w-4 h-4" />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={(e) => toggleBookmark(index, e)}
                          className={`p-2.5 rounded-xl border transition-all ${
                            bookmarked.includes(index)
                              ? 'border-amber-400 bg-amber-400/20 text-amber-400'
                              : 'border-white/10 text-white/40 hover:border-white/30 hover:text-white/80'
                          }`}
                        >
                          <FiBookmark
                            className={`w-4 h-4 ${
                              bookmarked.includes(index) ? 'fill-current' : ''
                            }`}
                          />
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-lg overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)',
              boxShadow: '0 20px 60px -20px #8B5CF680',
            }}
          >
            <span className="relative z-10 text-white flex items-center gap-3">
              Explore All Programs
              <FiArrowRight className="group-hover:translate-x-2 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </motion.button>
        </motion.div>
      </div>

      {/* Enhanced Modal */}
      <AnimatePresence>
        {selectedCourse && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xl"
            onClick={() => setSelectedCourse(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 40 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="bg-slate-900 rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-hidden border border-white/10 shadow-2xl"
              style={{
                boxShadow: `0 40px 100px -20px ${selectedCourse.accent}40`,
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={selectedCourse.image}
                  alt={selectedCourse.title}
                  fill
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent"
                  style={{
                    background: `linear-gradient(to top, #0F172A, ${selectedCourse.accent}40, transparent)`,
                  }}
                />

                <button
                  onClick={() => setSelectedCourse(null)}
                  className="absolute top-4 right-4 p-2.5 rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:bg-white/20 transition-all z-10"
                >
                  <FiX className="w-5 h-5" />
                </button>

                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span
                      className="px-3 py-1.5 rounded-xl text-xs font-bold backdrop-blur-xl border"
                      style={{
                        backgroundColor: `${selectedCourse.accent}30`,
                        borderColor: `${selectedCourse.accent}50`,
                        color: selectedCourse.accent,
                      }}
                    >
                      {selectedCourse.level}
                    </span>
                    <span className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white/10 backdrop-blur-xl border border-white/20 text-white">
                      {selectedCourse.duration}
                    </span>
                    <span className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-400/20 backdrop-blur-xl border border-amber-400/30 text-amber-400">
                      <FiStar className="w-3 h-3 fill-current" />
                      {selectedCourse.rating}
                    </span>
                  </div>
                  <h3 className="text-3xl font-black text-white mb-4">
                    {selectedCourse.title}
                  </h3>
                  <div className="flex items-center gap-6 text-white/60 text-sm">
                    <span className="flex items-center gap-2">
                      <div className="relative w-8 h-8 rounded-xl border-2 border-white/30 overflow-hidden">
                        <Image
                          src={selectedCourse.mentorAvatar}
                          alt={selectedCourse.mentor}
                          fill
                          className="object-cover"
                        />
                      </div>
                      {selectedCourse.mentor}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FiFolder className="w-4 h-4" />
                      {selectedCourse.projects} Projects
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FiUsers className="w-4 h-4" />
                      {selectedCourse.students.toLocaleString()} Students
                    </span>
                  </div>
                </div>
              </div>

              {/* Syllabus */}
              <div className="p-8 overflow-y-auto max-h-[35vh]">
                <div className="flex items-center gap-3 mb-6">
                  <FiTarget
                    className="w-5 h-5"
                    style={{ color: selectedCourse.accent }}
                  />
                  <h4 className="text-lg font-bold text-white">
                    Course Curriculum
                  </h4>
                </div>

                <div className="grid gap-2">
                  {selectedCourse.syllabus.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.03 }}
                      className="flex items-center gap-4 p-3.5 rounded-2xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-all group cursor-default"
                    >
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm flex-shrink-0"
                        style={{
                          background: `linear-gradient(135deg, ${selectedCourse.accent}, ${selectedCourse.accent}aa)`,
                          color: '#fff',
                        }}
                      >
                        {index + 1}
                      </div>
                      <span className="text-sm text-white/80 font-medium group-hover:text-white transition-colors flex-1">
                        {item}
                      </span>
                      <FiCheck className="w-5 h-5 text-emerald-400 opacity-0 group-hover:opacity-100 transition-all flex-shrink-0" />
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-white/10 bg-white/5 backdrop-blur-xl">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <p className="text-xs text-white/40 uppercase tracking-wider mb-1">
                      Investment
                    </p>
                    <p className="text-3xl font-black text-white">
                      {selectedCourse.price}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 justify-end max-w-[200px]">
                    {selectedCourse.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg text-[10px] font-medium border"
                        style={{
                          backgroundColor: `${selectedCourse.accent}15`,
                          borderColor: `${selectedCourse.accent}35`,
                          color: selectedCourse.accent,
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 px-6 py-4 rounded-2xl font-bold text-white flex items-center justify-center gap-2"
                    style={{
                      background: `linear-gradient(135deg, ${selectedCourse.accent}, ${selectedCourse.accent}dd)`,
                      boxShadow: `0 20px 40px -15px ${selectedCourse.accent}60`,
                    }}
                  >
                    Enroll Now
                    <FiArrowRight className="w-5 h-5" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-6 py-4 rounded-2xl font-bold border border-white/20 text-white flex items-center gap-2 hover:bg-white/10 transition-colors"
                  >
                    <FiDownload className="w-5 h-5" />
                    Brochure
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        @keyframes particleFloat {
          0% {
            transform: translateY(100vh) scale(0);
            opacity: 0;
          }
          10% {
            opacity: 0.3;
          }
          90% {
            opacity: 0.3;
          }
          100% {
            transform: translateY(-100vh) scale(1);
            opacity: 0;
          }
        }

        @keyframes spin-slow {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }

        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
    </section>
  );
}
