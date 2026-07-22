'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import {
  FiLinkedin,
  FiGithub,
  FiAward,
  FiCode,
  FiHeart,
  FiArrowRight,
  FiStar,
} from 'react-icons/fi';

const mentors = [
  {
    name: 'Rahul Sharma',
    role: 'Senior Full Stack Developer',
    image: '/team/mentor1.jpg',
    experience: '10+ Years',
    expertise: ['React', 'Node.js', 'AWS', 'System Design'],
    certifications: ['AWS Solutions Architect', 'Google Cloud Professional'],
    philosophy:
      'Learning by building real-world projects that solve actual problems',
    signatureProject:
      'Built scalable fintech platform processing $10M+ transactions',
  },
  {
    name: 'Priya Patel',
    role: 'Lead UI/UX Designer',
    image: '/team/mentor2.jpg',
    experience: '8+ Years',
    expertise: ['UI/UX Design', 'Figma', 'Design Systems', 'Research'],
    certifications: ['Google UX Design', 'Interaction Design Foundation'],
    philosophy:
      'Design thinking first, code second. Empathy drives great products.',
    signatureProject:
      'Designed award-winning healthcare app used by 500K+ patients',
  },
  {
    name: 'Arjun Mehta',
    role: 'AI/ML Engineer',
    image: '/team/mentor3.jpg',
    experience: '12+ Years',
    expertise: ['Machine Learning', 'Deep Learning', 'Python', 'TensorFlow'],
    certifications: ['TensorFlow Developer', 'AWS ML Specialty'],
    philosophy: 'AI should be accessible to everyone. Demystify the complex.',
    signatureProject: 'ML model with 98% accuracy in predictive maintenance',
  },
  {
    name: 'Sneha Reddy',
    role: 'DevOps Architect',
    image: '/team/mentor4.jpg',
    experience: '9+ Years',
    expertise: ['Docker', 'Kubernetes', 'AWS', 'CI/CD'],
    certifications: ['AWS DevOps Engineer', 'Azure DevOps Expert', 'CKA'],
    philosophy: 'Automation is the key to scalable, reliable systems',
    signatureProject: 'Reduced deployment time from hours to minutes',
  },
];

export default function MentorTeam() {
  const [expandedIndex, setExpandedIndex] = useState(null);

  return (
    <section className="relative section-padding bg-neutral-50 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#fafafa_1px,transparent_1px),linear-gradient(to_bottom,#fafafa_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gold-400/3 rounded-full blur-[100px]" />

      <div className="container-max relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold bg-gold-100 text-gold-700 border border-gold-200 mb-6">
            <FiStar className="w-4 h-4" />
            Expert Guidance
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 mb-6">
            Meet Our{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-gold-400 to-gold-600">
              Mentors
            </span>
          </h2>
          <p className="text-xl text-neutral-500 max-w-3xl mx-auto">
            Learn from industry experts with years of experience at top tech
            companies
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mentors.map((mentor, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              onClick={() =>
                setExpandedIndex(expandedIndex === index ? null : index)
              }
              className="group cursor-pointer"
            >
              <div
                className={`relative bg-white rounded-2xl overflow-hidden border transition-all duration-300 ${
                  expandedIndex === index
                    ? 'border-gold-400 shadow-xl shadow-gold-400/10'
                    : 'border-neutral-200 hover:border-gold-300 hover:shadow-lg'
                }`}
              >
                {/* Gradient Top */}
                <div className="h-24 bg-gradient-to-br from-gold-400 to-gold-600 relative">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.2),transparent)]" />
                </div>

                {/* Avatar */}
                <div className="px-5 -mt-12">
                  <div className="relative w-20 h-20 rounded-2xl border-4 border-white shadow-lg overflow-hidden mx-auto">
                    <Image
                      src={mentor.image}
                      alt={mentor.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Info */}
                <div className="p-5 text-center">
                  <h3 className="text-lg font-bold text-neutral-900 group-hover:text-gold-600 transition-colors">
                    {mentor.name}
                  </h3>
                  <p className="text-gold-600 font-medium text-sm mb-1">
                    {mentor.role}
                  </p>
                  <p className="text-neutral-400 text-xs">
                    {mentor.experience} experience
                  </p>

                  {/* Expertise Tags */}
                  <div className="flex flex-wrap gap-1.5 justify-center mt-4">
                    {mentor.expertise.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 rounded-md bg-gold-50 text-gold-600 text-[10px] font-medium border border-gold-100"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Expanded Content */}
                  {expandedIndex === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 pt-4 border-t border-neutral-100 text-left space-y-3"
                    >
                      <div>
                        <div className="flex items-center gap-2 text-gold-600 text-xs font-semibold mb-1.5">
                          <FiAward className="w-3.5 h-3.5" />
                          Certifications
                        </div>
                        {mentor.certifications.map((cert, i) => (
                          <p key={i} className="text-neutral-500 text-xs pl-5">
                            • {cert}
                          </p>
                        ))}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 text-gold-600 text-xs font-semibold mb-1.5">
                          <FiCode className="w-3.5 h-3.5" />
                          Signature Project
                        </div>
                        <p className="text-neutral-500 text-xs pl-5">
                          {mentor.signatureProject}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
