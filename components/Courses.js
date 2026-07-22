'use client';
import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import { Clock, BarChart, Award } from 'lucide-react';

const courses = [
  {
    title: 'Full Stack Development',
    img: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=600&q=80',
    duration: '6 Months',
    level: 'Intermediate',
    tech: ['React', 'Node.js', 'MongoDB', 'Express'],
    mentor: 'Rahul Sharma',
  },
  {
    title: 'AI & Machine Learning',
    img: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=600&q=80',
    duration: '8 Months',
    level: 'Advanced',
    tech: ['Python', 'TensorFlow', 'PyTorch', 'NLP'],
    mentor: 'Dr. Anjali Verma',
  },
  {
    title: 'UI/UX Design',
    img: 'https://images.unsplash.com/photo-1561070791-2526d30994b8?w=600&q=80',
    duration: '4 Months',
    level: 'Beginner',
    tech: ['Figma', 'Adobe XD', 'Prototyping', 'Design Systems'],
    mentor: 'Karan Mehta',
  },
];

export default function Courses() {
  return (
    <section id="courses" className="relative py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          tagline="Featured Courses"
          title={
            <>
              Learn the skills{' '}
              <span className="text-gradient">companies hire for.</span>
            </>
          }
          subtitle="Handpicked courses designed by industry experts to make you job-ready from day one."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative bg-white rounded-3xl overflow-hidden border border-navy/5 shadow-sm hover:shadow-2xl transition-all duration-500"
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={c.img}
                  alt={c.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end text-white">
                  <h3 className="font-display text-2xl font-bold">{c.title}</h3>
                  <span className="px-3 py-1 bg-white/20 backdrop-blur rounded-full text-xs font-semibold">
                    {c.level}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 mb-4 text-sm text-navy/60">
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4 text-electric" /> {c.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <BarChart className="w-4 h-4 text-electric" /> {c.level}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {c.tech.map((t, j) => (
                    <span
                      key={j}
                      className="px-2 py-1 bg-light-gray text-navy/70 text-xs rounded-md font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="pt-6 border-t border-navy/5 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-electric to-cyan"></div>
                    <span className="text-sm font-medium text-navy/80">
                      {c.mentor}
                    </span>
                  </div>
                  <button className="text-sm font-semibold text-electric hover:underline flex items-center gap-1">
                    Enroll <span>→</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
