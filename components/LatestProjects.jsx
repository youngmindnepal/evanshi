'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import {
  FiExternalLink,
  FiGithub,
  FiClock,
  FiTrendingUp,
  FiArrowRight,
} from 'react-icons/fi';

const projects = [
  {
    title: 'E-Commerce Platform Redesign',
    description:
      'Complete redesign and development of a modern e-commerce platform handling 100K+ daily users',
    client: 'FashionRetail Inc.',
    industry: 'E-Commerce',
    technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'Redis', 'AWS'],
    timeline: '4 Months',
    outcome: '40% increase in conversion rate, 60% faster page loads',
    image: '/projects/ecommerce.jpg',
  },
  {
    title: 'Healthcare Management System',
    description:
      'End-to-end healthcare platform connecting patients, doctors, and hospitals',
    client: 'MediCare Solutions',
    industry: 'Healthcare',
    technologies: ['React', 'Python', 'Django', 'PostgreSQL', 'Docker'],
    timeline: '6 Months',
    outcome: 'Streamlined operations for 50+ hospitals, 200K+ patient records',
    image: '/projects/healthcare.jpg',
  },
  {
    title: 'FinTech Dashboard',
    description:
      'Real-time financial analytics dashboard with ML-powered insights',
    client: 'InvestSmart',
    industry: 'Finance',
    technologies: ['Vue.js', 'Python', 'FastAPI', 'TimescaleDB', 'TensorFlow'],
    timeline: '5 Months',
    outcome: 'Real-time processing of 1M+ transactions daily',
    image: '/projects/fintech.jpg',
  },
];

export default function LatestProjects() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section
      className="relative section-padding"
      style={{ backgroundColor: 'rgba(25, 65, 119, 0.95)' }}
    >
      {/* Background orbs */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gold-400/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gold-500/3 rounded-full blur-[120px]" />

      <div className="container-max relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold bg-gold-400/10 text-gold-400 border border-gold-400/20 mb-6">
            Our Work
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Latest{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-gold-200 to-gold-400">
              Projects
            </span>
          </h2>
          <p className="text-xl text-white/60 max-w-3xl mx-auto">
            Showcase of real projects built by our students and development team
          </p>
        </motion.div>

        <div className="space-y-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-gold-400/20 to-gold-600/10 rounded-3xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative grid grid-cols-1 lg:grid-cols-5 gap-6 p-6 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 group-hover:border-gold-400/20 transition-all duration-500">
                {/* Image */}
                <div className="lg:col-span-2 relative h-48 lg:h-full rounded-2xl overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-gold-400/20 backdrop-blur-sm text-gold-400 text-xs font-medium border border-gold-400/30">
                      {project.industry}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="lg:col-span-3 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-xl lg:text-2xl font-bold text-white mb-1 group-hover:text-gold-400 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-white/40 text-sm">
                          {project.client}
                        </p>
                      </div>
                    </div>
                    <p className="text-white/60 text-sm mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-gold-400/10 text-gold-400 text-xs font-medium border border-gold-400/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 text-sm text-white/40 mb-4">
                      <span className="flex items-center gap-1.5">
                        <FiClock className="w-4 h-4 text-gold-400" />
                        {project.timeline}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <FiTrendingUp className="w-4 h-4 text-gold-400" />
                        {project.outcome}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gold-400 text-neutral-900 font-semibold text-sm hover:shadow-gold transition-all group/btn">
                      <FiExternalLink className="w-4 h-4" />
                      Live Demo
                      <FiArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/20 text-white/70 text-sm hover:bg-white/10 transition-all">
                      <FiGithub className="w-4 h-4" />
                      Source Code
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button className="btn-secondary group text-lg">
            View All Projects
            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
