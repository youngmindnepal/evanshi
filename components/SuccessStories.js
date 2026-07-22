'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import {
  FiStar,
  FiTrendingUp,
  FiArrowLeft,
  FiArrowRight,
} from 'react-icons/fi';

const stories = [
  {
    name: 'Amit Kumar',
    role: 'Senior Software Engineer',
    company: 'Google',
    image: 'https://randomuser.me/api/portraits/men/22.jpg',
    beforeRole: 'College Student',
    afterRole: 'Senior Software Engineer',
    salary: '₹45 LPA',
    quote:
      'EVANSHI SOLUTION transformed my career completely. The hands-on training and real project experience helped me crack Google interviews.',
    rating: 5,
  },
  {
    name: 'Neha Singh',
    role: 'Product Designer',
    company: 'Flipkart',
    image: 'https://randomuser.me/api/portraits/women/22.jpg',
    beforeRole: 'Graphic Designer',
    afterRole: 'Product Designer',
    salary: '₹28 LPA',
    quote:
      'The design thinking approach changed my perspective. From graphic designer to product designer in just 4 months.',
    rating: 5,
  },
  {
    name: 'Rohit Verma',
    role: 'ML Engineer',
    company: 'Microsoft',
    image: 'https://randomuser.me/api/portraits/men/42.jpg',
    beforeRole: 'Data Analyst',
    afterRole: 'ML Engineer',
    salary: '₹35 LPA',
    quote:
      'The AI/ML course was comprehensive and practical. Mentorship from industry experts was invaluable.',
    rating: 5,
  },
  {
    name: 'Ananya Gupta',
    role: 'DevOps Engineer',
    company: 'Amazon',
    image: 'https://randomuser.me/api/portraits/women/42.jpg',
    beforeRole: 'System Admin',
    afterRole: 'DevOps Engineer',
    salary: '₹32 LPA',
    quote:
      'From zero cloud knowledge to AWS certified in 6 months. The hands-on labs were game-changers.',
    rating: 5,
  },
  {
    name: 'Vikram Patel',
    role: 'Full Stack Developer',
    company: 'Stripe',
    image: 'https://randomuser.me/api/portraits/men/52.jpg',
    beforeRole: 'Mechanical Engineer',
    afterRole: 'Full Stack Developer',
    salary: '₹40 LPA',
    quote:
      'The full stack bootcamp is intense but worth every penny. Curriculum is industry-aligned.',
    rating: 5,
  },
];

export default function SuccessStories() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-emerald-50 text-emerald-500 font-medium text-sm mb-4">
            Student Success
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-navy-500 mb-6">
            Success <span className="text-gradient">Stories</span>
          </h2>
          <p className="text-xl text-charcoal-400 max-w-3xl mx-auto">
            Real stories of students who transformed their careers through
            EVANSHI SOLUTION
          </p>
        </motion.div>

        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white shadow-lg border border-navy-100 flex items-center justify-center hover:bg-electric-50 transition-all"
          >
            <FiArrowLeft className="w-5 h-5 text-navy-500" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white shadow-lg border border-navy-100 flex items-center justify-center hover:bg-electric-50 transition-all"
          >
            <FiArrowRight className="w-5 h-5 text-navy-500" />
          </button>

          {/* Stories Carousel */}
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {stories.map((story, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="min-w-[350px] md:min-w-[400px] snap-center"
              >
                <div className="p-8 rounded-3xl bg-gradient-to-br from-electric-50 to-cyan-50 border border-electric-100 hover:shadow-xl transition-all h-full">
                  {/* Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <img
                      src={story.image}
                      alt={story.name}
                      className="w-16 h-16 rounded-2xl object-cover"
                    />
                    <div>
                      <h4 className="text-lg font-bold text-navy-500">
                        {story.name}
                      </h4>
                      <p className="text-electric-500 font-medium text-sm">
                        {story.role}
                      </p>
                      <p className="text-charcoal-400 text-sm">
                        {story.company}
                      </p>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(story.rating)].map((_, i) => (
                      <FiStar
                        key={i}
                        className="w-5 h-5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote className="text-charcoal-400 leading-relaxed mb-6">
                    "{story.quote}"
                  </blockquote>

                  {/* Journey */}
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-white">
                    <div className="text-center">
                      <p className="text-xs text-charcoal-400">Before</p>
                      <p className="text-sm font-semibold text-navy-500">
                        {story.beforeRole}
                      </p>
                    </div>
                    <FiTrendingUp className="w-5 h-5 text-emerald-500" />
                    <div className="text-center">
                      <p className="text-xs text-charcoal-400">After</p>
                      <p className="text-sm font-semibold text-emerald-500">
                        {story.afterRole}
                      </p>
                    </div>
                  </div>

                  {/* Salary */}
                  <div className="mt-4 text-center">
                    <span className="inline-block px-4 py-2 rounded-full bg-emerald-100 text-emerald-600 font-bold">
                      {story.salary}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
