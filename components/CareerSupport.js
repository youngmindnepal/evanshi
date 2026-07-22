'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  FiFileText,
  FiMic,
  FiMap,
  FiTarget,
  FiUsers,
  FiSend,
  FiArrowRight,
  FiStar,
  FiChevronRight,
  FiPlay,
  FiCheckCircle,
} from 'react-icons/fi';

const services = [
  {
    icon: FiFileText,
    title: 'Resume Review',
    description:
      'Get your resume reviewed by industry experts who know what recruiters look for.',
    includes: [
      'ATS optimization',
      'Content improvement',
      'Format suggestions',
      'Keyword targeting',
    ],
    stat: '95%',
    statLabel: 'Success Rate',
    gradient: 'from-gold-400 to-gold-600',
    bgGradient: 'from-gold-400/10 to-gold-600/5',
  },
  {
    icon: FiMic,
    title: 'Mock Interviews',
    description:
      'Practice with real interviewers and get detailed feedback to improve.',
    includes: [
      'Technical rounds',
      'System design',
      'HR interviews',
      'Behavioral questions',
    ],
    stat: '50+',
    statLabel: 'Interviewers',
    gradient: 'from-gold-400 to-amber-600',
    bgGradient: 'from-gold-400/10 to-amber-600/5',
  },
  {
    icon: FiMap,
    title: 'Career Roadmaps',
    description:
      'Personalized career planning based on your goals and current skill level.',
    includes: [
      'Skill assessment',
      'Learning path',
      'Timeline planning',
      'Milestone tracking',
    ],
    stat: '100%',
    statLabel: 'Personalized',
    gradient: 'from-gold-500 to-gold-700',
    bgGradient: 'from-gold-500/10 to-gold-700/5',
  },
  {
    icon: FiTarget,
    title: 'Placement Support',
    description:
      'Direct referrals to our 200+ hiring partners with interview preparation.',
    includes: [
      'Job matching',
      'Referral program',
      'Interview scheduling',
      'Offer negotiation',
    ],
    stat: '200+',
    statLabel: 'Partners',
    gradient: 'from-gold-500 to-yellow-600',
    bgGradient: 'from-gold-500/10 to-yellow-600/5',
  },
  {
    icon: FiUsers,
    title: 'Networking Events',
    description:
      'Connect with industry professionals, alumni, and potential employers.',
    includes: [
      'Tech meetups',
      'Hiring drives',
      'Alumni network',
      'Industry talks',
    ],
    stat: '5000+',
    statLabel: 'Network',
    gradient: 'from-gold-600 to-gold-800',
    bgGradient: 'from-gold-600/10 to-gold-800/5',
  },
  {
    icon: FiSend,
    title: 'Portfolio Review',
    description:
      'Get expert feedback on your portfolio and GitHub profile to stand out.',
    includes: [
      'Project showcase',
      'GitHub optimization',
      'Portfolio website',
      'Case studies',
    ],
    stat: '4.9',
    statLabel: 'Rating',
    gradient: 'from-gold-400 to-gold-500',
    bgGradient: 'from-gold-400/10 to-gold-500/5',
  },
];

// Animated counter hook
const useCountUp = (end, duration = 2, start = 0) => {
  const [count, setCount] = useState(start);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useState(() => {
    if (!isInView) return;
    let startTime;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * (end - start) + start));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isInView, end, duration, start]);

  return { count, ref };
};

const ServiceCard = ({ service, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.1, duration: 0.5, type: 'spring' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative"
    >
      {/* Hover Glow */}
      <div
        className={`absolute -inset-1 bg-gradient-to-br ${service.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-700`}
      />

      {/* Card */}
      <div className="relative h-full p-6 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 group-hover:border-gold-400/30 transition-all duration-500 overflow-hidden">
        {/* Animated Background Gradient */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${service.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
        />

        {/* Corner Decoration */}
        <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-gold-400/5 group-hover:bg-gold-400/10 transition-colors duration-500" />
        <div className="absolute -bottom-8 -left-8 w-16 h-16 rounded-full bg-gold-400/5 group-hover:bg-gold-400/10 transition-colors duration-500" />

        <div className="relative z-10">
          {/* Icon & Stat Row */}
          <div className="flex items-start justify-between mb-4">
            <motion.div
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.6 }}
              className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center shadow-lg shadow-gold-400/20 flex-shrink-0`}
            >
              <service.icon className="w-6 h-6 text-white" />
            </motion.div>
            <div className="text-right">
              <div className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gold-300 to-gold-500">
                {service.stat}
              </div>
              <div className="text-[10px] text-white/40 uppercase tracking-wider">
                {service.statLabel}
              </div>
            </div>
          </div>

          {/* Title & Description */}
          <h3 className="text-lg font-bold text-white mb-2 group-hover:text-gold-400 transition-colors">
            {service.title}
          </h3>
          <p className="text-white/50 text-sm leading-relaxed mb-4">
            {service.description}
          </p>

          {/* Feature List */}
          <div className="space-y-1.5">
            {service.includes.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={isHovered ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-2 text-xs text-white/60"
              >
                <span
                  className={`w-1 h-1 rounded-full bg-gradient-to-r ${service.gradient} flex-shrink-0`}
                />
                {item}
              </motion.div>
            ))}
          </div>

          {/* Hover CTA */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="mt-4 pt-4 border-t border-white/10"
              >
                <button className="flex items-center gap-2 text-gold-400 text-xs font-semibold group/btn">
                  Learn More
                  <FiArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default function CareerSupport() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section
      className="relative section-padding overflow-hidden"
      style={{ backgroundColor: 'rgba(25, 65, 119, 0.97)' }}
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        {/* Animated Grid */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }}
          />
        </div>

        {/* Floating Orbs */}
        <div className="absolute top-1/4 -left-20 w-[300px] h-[300px] bg-gold-400/5 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] bg-gold-500/5 rounded-full blur-[120px] animate-pulse animation-delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-300/3 rounded-full blur-[150px]" />
      </div>

      <div className="container-max relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-400/10 text-gold-400 border border-gold-400/20 mb-6 backdrop-blur-sm"
          >
            <FiStar className="w-4 h-4" />
            <span className="text-sm font-semibold">Career Growth</span>
          </motion.div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Career{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-gold-200 to-gold-400">
              Support
            </span>
          </h2>
          <p className="text-xl text-white/60 max-w-3xl mx-auto leading-relaxed">
            Comprehensive career services to help you land your dream job and
            grow professionally
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>

        {/* Process Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-center mb-10">
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3">
              How It{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-gold-200 to-gold-400">
                Works
              </span>
            </h3>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { step: '01', title: 'Assessment', desc: 'Evaluate your skills' },
              { step: '02', title: 'Strategy', desc: 'Create your roadmap' },
              { step: '03', title: 'Execute', desc: 'Implement the plan' },
              { step: '04', title: 'Succeed', desc: 'Land your dream job' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ scale: 1.05 }}
                className="relative text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-gold-400/30 transition-all group cursor-pointer"
              >
                <div className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gold-300 to-gold-500 mb-2">
                  {item.step}
                </div>
                <h4 className="text-white font-bold text-sm mb-1">
                  {item.title}
                </h4>
                <p className="text-white/40 text-xs">{item.desc}</p>
                {i < 3 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 transform -translate-y-1/2 z-10">
                    <FiChevronRight className="w-5 h-5 text-gold-400/30" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-gold-400/10 to-gold-600/5 rounded-3xl blur-2xl" />
          <div className="relative p-10 lg:p-14 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 text-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-gold"
            >
              <FiPlay className="w-7 h-7 text-white ml-0.5" />
            </motion.div>
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
              Ready to Accelerate Your Career?
            </h3>
            <p className="text-white/60 mb-8 max-w-xl mx-auto">
              Join thousands of professionals who have transformed their careers
              with our expert guidance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary group text-lg">
                Get Career Support
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 rounded-full border-2 border-gold-400/30 text-gold-400 font-semibold text-lg hover:bg-gold-400/10 hover:border-gold-400/60 transition-all duration-300">
                View Success Stories
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
