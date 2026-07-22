'use client';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import {
  ArrowUpRight,
  Sparkles,
  BookOpen,
  Eye,
  Heart,
  Share2,
  Clock,
  ChevronRight,
  ExternalLink,
  Zap,
  Layers,
} from 'lucide-react';
import Image from 'next/image';

const projects = [
  {
    title: 'FinTech Dashboard',
    tech: 'Next.js, Node, Stripe',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
    gradient: 'from-emerald-400 to-teal-600',
    accent: '#10B981',
    stats: { views: '2.4k', likes: '186' },
    liveUrl: '#',
  },
  {
    title: 'AI Health Monitor',
    tech: 'Python, TensorFlow, React',
    img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80',
    gradient: 'from-violet-400 to-purple-600',
    accent: '#8B5CF6',
    stats: { views: '3.1k', likes: '254' },
    liveUrl: '#',
  },
  {
    title: 'E-Commerce Platform',
    tech: 'Next.js, Prisma, PostgreSQL',
    img: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=80',
    gradient: 'from-amber-400 to-orange-600',
    accent: '#F59E0B',
    stats: { views: '1.8k', likes: '142' },
    liveUrl: '#',
  },
];

const blogs = [
  {
    title: 'Why TypeScript is taking over the web',
    category: 'Development',
    read: '5 min read',
    gradient: 'from-blue-400 to-cyan-600',
    accent: '#3B82F6',
    date: 'Mar 15, 2024',
    author: 'Alex Chen',
  },
  {
    title: 'How to ace your first technical interview',
    category: 'Career',
    read: '7 min read',
    gradient: 'from-rose-400 to-pink-600',
    accent: '#F43F5E',
    date: 'Mar 12, 2024',
    author: 'Sarah Kim',
  },
  {
    title: 'Building MVPs that investors love',
    category: 'Startup',
    read: '6 min read',
    gradient: 'from-green-400 to-emerald-600',
    accent: '#22C55E',
    date: 'Mar 10, 2024',
    author: 'Mike Ross',
  },
  {
    title: 'The future of serverless architecture',
    category: 'Development',
    read: '8 min read',
    gradient: 'from-orange-400 to-red-600',
    accent: '#F97316',
    date: 'Mar 8, 2024',
    author: 'Lisa Park',
  },
];

const GlowingOrb = ({ color, size, position }) => (
  <div
    className="absolute rounded-full blur-3xl animate-pulse"
    style={{
      background: `radial-gradient(circle, ${color}20, transparent)`,
      width: size,
      height: size,
      ...position,
      animationDelay: `${Math.random() * 2}s`,
    }}
  />
);

const FloatingElement = ({ children, className, delay = 0 }) => (
  <motion.div
    className={className}
    animate={{
      y: [-10, 10, -10],
      rotate: [-2, 2, -2],
    }}
    transition={{
      duration: 6,
      repeat: Infinity,
      delay,
      ease: 'easeInOut',
    }}
  >
    {children}
  </motion.div>
);

export default function ProjectsBlog() {
  const [hoveredProject, setHoveredProject] = useState(null);
  const [activeBlog, setActiveBlog] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 bg-gradient-to-br from-slate-50 via-white to-purple-50 overflow-hidden"
    >
      {/* Animated Background Elements */}
      <GlowingOrb
        color="#8B5CF6"
        size="600px"
        position={{ top: '-200px', right: '-100px' }}
      />
      <GlowingOrb
        color="#10B981"
        size="500px"
        position={{ bottom: '-150px', left: '-100px' }}
      />
      <GlowingOrb
        color="#F59E0B"
        size="300px"
        position={{
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#8B5CF6 1px, transparent 1px), linear-gradient(to right, #8B5CF6 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Mouse Follow Gradient */}
      <div
        className="absolute w-[800px] h-[800px] rounded-full opacity-20 blur-[100px] pointer-events-none transition-transform duration-1000"
        style={{
          background: 'radial-gradient(circle, #8B5CF6, #10B981, transparent)',
          left: mousePosition.x - 400,
          top: mousePosition.y - 400,
        }}
      />

      {/* Floating Decorative Elements */}
      <FloatingElement className="absolute top-20 left-10 text-4xl" delay={0}>
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-400/20 to-purple-400/20 backdrop-blur-sm border border-violet-200/30 flex items-center justify-center">
          <Sparkles className="w-8 h-8 text-violet-400" />
        </div>
      </FloatingElement>

      <FloatingElement
        className="absolute bottom-32 right-16 text-4xl"
        delay={2}
      >
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400/20 to-teal-400/20 backdrop-blur-sm border border-emerald-200/30 flex items-center justify-center">
          <Zap className="w-10 h-10 text-emerald-400" />
        </div>
      </FloatingElement>

      <FloatingElement className="absolute top-1/2 right-10 text-3xl" delay={4}>
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-400/20 to-orange-400/20 backdrop-blur-sm border border-amber-200/30 flex items-center justify-center rotate-12">
          <Layers className="w-7 h-7 text-amber-400" />
        </div>
      </FloatingElement>

      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionHeading
            tagline="Projects & Insights"
            title={
              <>
                See what we{' '}
                <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-emerald-500 bg-clip-text text-transparent">
                    build & share.
                  </span>
                  <svg
                    className="absolute -bottom-2 left-0 w-full"
                    viewBox="0 0 200 20"
                    fill="none"
                  >
                    <path
                      d="M0 15 Q50 5, 100 15 Q150 25, 200 15"
                      stroke="url(#headingUnderline)"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="headingUnderline">
                        <stop offset="0%" stopColor="#8B5CF6" />
                        <stop offset="50%" stopColor="#A855F7" />
                        <stop offset="100%" stopColor="#10B981" />
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
              </>
            }
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-16">
          {/* Projects Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="font-black text-3xl text-slate-800 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-white" />
                  </span>
                  Latest Projects
                </h3>
                <p className="text-slate-500 mt-2 ml-11">
                  Innovative solutions we've crafted
                </p>
              </div>
              <motion.a
                href="#"
                whileHover={{ x: 5 }}
                className="group flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold text-sm transition-colors"
              >
                View All
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.a>
            </div>

            <div className="space-y-6">
              {projects.map((project, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  onMouseEnter={() => setHoveredProject(i)}
                  onMouseLeave={() => setHoveredProject(null)}
                  className="group relative cursor-pointer"
                >
                  <motion.div
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="relative flex gap-6 p-5 rounded-3xl bg-white border border-slate-200/60 hover:border-transparent transition-all duration-500 overflow-hidden"
                    style={{
                      boxShadow:
                        hoveredProject === i
                          ? `0 20px 60px -20px ${project.accent}30`
                          : '0 4px 20px -10px rgba(0,0,0,0.05)',
                    }}
                  >
                    {/* Hover Glow */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"
                      style={{
                        background: `radial-gradient(circle at 30% 50%, ${project.accent}10, transparent 70%)`,
                      }}
                    />

                    {/* Image Container */}
                    <div className="relative w-36 h-36 rounded-2xl overflow-hidden flex-shrink-0">
                      <Image
                        src={project.img}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                      />

                      {/* Live Demo Overlay */}
                      <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center backdrop-blur-sm">
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-slate-900 font-bold text-sm"
                        >
                          <Eye className="w-4 h-4" />
                          Live Demo
                        </motion.div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-col justify-center flex-1 relative">
                      <motion.div
                        animate={{ x: hoveredProject === i ? 5 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <h4
                          className="font-black text-xl text-slate-800 mb-2 group-hover:text-transparent group-hover:bg-clip-text transition-all duration-300"
                          style={{
                            backgroundImage:
                              hoveredProject === i
                                ? `linear-gradient(to right, ${project.accent}, ${project.accent}dd)`
                                : 'none',
                          }}
                        >
                          {project.title}
                        </h4>
                        <p className="text-sm text-slate-500 mb-3 font-medium">
                          {project.tech}
                        </p>

                        {/* Stats */}
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1.5 text-xs text-slate-400">
                            <Eye className="w-3.5 h-3.5" />
                            {project.stats.views}
                          </span>
                          <span className="flex items-center gap-1.5 text-xs text-slate-400">
                            <Heart className="w-3.5 h-3.5" />
                            {project.stats.likes}
                          </span>
                          <motion.span
                            animate={{
                              opacity: hoveredProject === i ? 1 : 0,
                              x: hoveredProject === i ? 0 : -10,
                            }}
                            className="flex items-center gap-1 text-xs font-bold"
                            style={{ color: project.accent }}
                          >
                            View Project
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </motion.span>
                        </div>
                      </motion.div>
                    </div>

                    {/* Accent Line */}
                    <motion.div
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-12 rounded-r-full"
                      style={{
                        background: `linear-gradient(to bottom, ${project.accent}, ${project.accent}88)`,
                      }}
                      animate={{
                        scaleY: hoveredProject === i ? 1.5 : 1,
                        opacity: hoveredProject === i ? 1 : 0.5,
                      }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Blog Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="font-black text-3xl text-slate-800 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                    <BookOpen className="w-4 h-4 text-white" />
                  </span>
                  From the Blog
                </h3>
                <p className="text-slate-500 mt-2 ml-11">
                  Insights & knowledge sharing
                </p>
              </div>
              <motion.a
                href="#"
                whileHover={{ x: 5 }}
                className="group flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold text-sm transition-colors"
              >
                View All
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.a>
            </div>

            <div className="space-y-4">
              {blogs.map((blog, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  onMouseEnter={() => setActiveBlog(i)}
                  onMouseLeave={() => setActiveBlog(null)}
                  className="group cursor-pointer"
                >
                  <motion.div
                    whileHover={{
                      y: -3,
                      transition: { duration: 0.2 },
                    }}
                    className="relative p-6 rounded-2xl bg-white border border-slate-200/60 hover:border-transparent transition-all duration-500 overflow-hidden"
                    style={{
                      boxShadow:
                        activeBlog === i
                          ? `0 15px 50px -15px ${blog.accent}25`
                          : '0 2px 10px -5px rgba(0,0,0,0.05)',
                    }}
                  >
                    {/* Animated Background Gradient */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-r ${blog.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                    />

                    {/* Accent Corner */}
                    <motion.div
                      className="absolute top-0 right-0 w-20 h-20 rounded-bl-3xl"
                      style={{
                        background: `linear-gradient(135deg, transparent 50%, ${blog.accent}15 50%)`,
                      }}
                      animate={{
                        scale: activeBlog === i ? 1.2 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                    />

                    <div className="relative">
                      {/* Meta Info */}
                      <div className="flex items-center gap-3 mb-3">
                        <motion.span
                          className="px-3 py-1.5 rounded-xl text-xs font-bold backdrop-blur-sm border"
                          style={{
                            backgroundColor: `${blog.accent}10`,
                            borderColor: `${blog.accent}30`,
                            color: blog.accent,
                          }}
                          whileHover={{ scale: 1.05 }}
                        >
                          {blog.category}
                        </motion.span>
                        <span className="flex items-center gap-1.5 text-xs text-slate-400">
                          <Clock className="w-3 h-3" />
                          {blog.read}
                        </span>
                        <span className="text-xs text-slate-300">•</span>
                        <span className="text-xs text-slate-400">
                          {blog.date}
                        </span>
                      </div>

                      {/* Title */}
                      <h4
                        className="font-bold text-lg text-slate-800 mb-3 group-hover:text-transparent group-hover:bg-clip-text transition-all duration-300 leading-snug"
                        style={{
                          backgroundImage:
                            activeBlog === i
                              ? `linear-gradient(to right, ${blog.accent}, ${blog.accent}cc)`
                              : 'none',
                        }}
                      >
                        {blog.title}
                      </h4>

                      {/* Bottom Row */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold"
                            style={{
                              background: `linear-gradient(135deg, ${blog.accent}, ${blog.accent}cc)`,
                            }}
                          >
                            {blog.author[0]}
                          </div>
                          <span className="text-sm text-slate-500 font-medium">
                            {blog.author}
                          </span>
                        </div>

                        <motion.div
                          animate={{
                            x: activeBlog === i ? 0 : -10,
                            opacity: activeBlog === i ? 1 : 0,
                          }}
                          className="flex items-center gap-2"
                        >
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-2 rounded-xl hover:bg-slate-100 transition-colors"
                          >
                            <Share2 className="w-4 h-4 text-slate-400" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-4 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-1.5"
                            style={{
                              background: `linear-gradient(135deg, ${blog.accent}, ${blog.accent}dd)`,
                              boxShadow: `0 8px 25px -10px ${blog.accent}60`,
                            }}
                          >
                            Read More
                            <ArrowUpRight className="w-3 h-3" />
                          </motion.button>
                        </motion.div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <motion.div
                      className="absolute bottom-0 left-0 h-1 rounded-full"
                      style={{
                        background: `linear-gradient(to right, ${blog.accent}, ${blog.accent}88)`,
                      }}
                      animate={{
                        width: activeBlog === i ? '100%' : '0%',
                      }}
                      transition={{ duration: 0.5 }}
                    />
                  </motion.div>
                </motion.div>
              ))}
            </div>

            {/* Newsletter CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-8 p-6 rounded-3xl bg-gradient-to-br from-violet-500 to-purple-600 text-white relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M30%2030L60%2060H0L30%2030z%22%20fill%3D%22none%22%20stroke%3D%22rgba(255%2C255%2C255%2C0.1)%22%20stroke-width%3D%221%22%2F%3E%3C%2Fsvg%3E')] opacity-30" />

              <div className="relative">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-5 h-5" />
                  <span className="text-sm font-bold uppercase tracking-wider">
                    Newsletter
                  </span>
                </div>
                <h4 className="font-black text-2xl mb-2">Stay in the loop</h4>
                <p className="text-white/80 text-sm mb-4">
                  Get weekly insights on tech, career & startups
                </p>

                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-white/40 backdrop-blur-sm text-sm"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 rounded-xl bg-white text-purple-600 font-bold text-sm hover:shadow-lg transition-shadow"
                  >
                    Subscribe
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Stats Ticker */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            {
              label: 'Projects Delivered',
              value: '150+',
              icon: Sparkles,
              color: '#8B5CF6',
            },
            {
              label: 'Blog Articles',
              value: '200+',
              icon: BookOpen,
              color: '#10B981',
            },
            { label: 'Readers', value: '50K+', icon: Eye, color: '#F59E0B' },
            {
              label: 'Code Commits',
              value: '10K+',
              icon: Layers,
              color: '#3B82F6',
            },
          ].map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="text-center p-6 rounded-2xl bg-white border border-slate-100 hover:border-slate-200 transition-all duration-300 relative overflow-hidden group"
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at center, ${stat.color}08, transparent 70%)`,
                }}
              />
              <div
                className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center"
                style={{
                  background: `linear-gradient(135deg, ${stat.color}15, ${stat.color}25)`,
                }}
              >
                <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
              </div>
              <div className="font-black text-3xl text-slate-800 mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-slate-500 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }
      `}</style>
    </section>
  );
}
