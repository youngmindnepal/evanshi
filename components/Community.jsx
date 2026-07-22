'use client';

import { motion } from 'framer-motion';
import {
  FiUsers,
  FiCalendar,
  FiCode,
  FiGithub,
  FiMessageCircle,
  FiGlobe,
} from 'react-icons/fi';

const highlights = [
  {
    icon: FiUsers,
    title: 'Student Clubs',
    description:
      'Join tech clubs focused on different technologies and collaborate on projects.',
    stats: '10+ Active Clubs',
  },
  {
    icon: FiCalendar,
    title: 'Tech Meetups',
    description:
      'Regular meetups with industry speakers, workshops, and networking sessions.',
    stats: 'Weekly Events',
  },
  {
    icon: FiCode,
    title: 'Coding Competitions',
    description:
      'Participate in hackathons, coding challenges, and competitive programming.',
    stats: 'Monthly Contests',
  },
  {
    icon: FiGithub,
    title: 'Open Source',
    description:
      'Contribute to open source projects and build your GitHub profile.',
    stats: '50+ Projects',
  },
  {
    icon: FiMessageCircle,
    title: 'Discord Community',
    description:
      '24/7 active community for doubt solving, discussions, and collaboration.',
    stats: '5000+ Members',
  },
  {
    icon: FiGlobe,
    title: 'Alumni Network',
    description:
      'Connect with successful alumni working at top tech companies worldwide.',
    stats: '2000+ Alumni',
  },
];

export default function Community() {
  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-green-50 text-green-500 font-medium text-sm mb-4">
            Join Us
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-navy-500 mb-6">
            Our <span className="text-gradient">Community</span>
          </h2>
          <p className="text-xl text-charcoal-400 max-w-3xl mx-auto">
            Be part of a thriving community of learners, developers, and tech
            enthusiasts
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group p-8 rounded-3xl border border-navy-100 hover:border-green-200 hover:shadow-lg transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <item.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-navy-500 mb-3">
                {item.title}
              </h3>
              <p className="text-charcoal-400 mb-4 leading-relaxed">
                {item.description}
              </p>
              <span className="inline-block px-4 py-2 rounded-full bg-green-50 text-green-500 font-medium text-sm">
                {item.stats}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Community CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center p-12 rounded-3xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100"
        >
          <FiUsers className="w-16 h-16 text-green-500 mx-auto mb-6" />
          <h3 className="text-3xl font-bold text-navy-500 mb-4">
            Ready to Join Our Community?
          </h3>
          <p className="text-charcoal-400 mb-8 max-w-2xl mx-auto">
            Connect with fellow developers, learn together, and grow your career
            in tech.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary bg-gradient-to-r from-green-500 to-emerald-500">
              Join Discord
            </button>
            <button className="btn-secondary">Explore Events</button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
