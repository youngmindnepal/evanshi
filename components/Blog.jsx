'use client';

import { motion } from 'framer-motion';
import { FiArrowRight, FiClock, FiUser } from 'react-icons/fi';

const posts = [
  {
    title: 'The Complete Guide to Becoming a Full Stack Developer in 2024',
    excerpt:
      'Everything you need to know about starting your journey as a full stack developer, from essential skills to job hunting.',
    category: 'Tutorial',
    author: 'Rahul Sharma',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
    date: 'Jan 15, 2024',
  },
  {
    title: 'Top 10 Design Patterns Every React Developer Should Know',
    excerpt:
      'Master these React design patterns to write cleaner, more maintainable code.',
    category: 'Tutorial',
    author: 'Priya Patel',
    readTime: '12 min read',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee',
    date: 'Jan 20, 2024',
  },
  {
    title: 'How I Landed a Job at Google After 6 Months of Training',
    excerpt:
      'My journey from a college student to a software engineer at Google, and how EVANSHI helped me get there.',
    category: 'Success Story',
    author: 'Amit Kumar',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c',
    date: 'Jan 25, 2024',
  },
];

export default function Blog() {
  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-purple-50 text-purple-500 font-medium text-sm mb-4">
            Insights
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-navy-500 mb-6">
            Blog & <span className="text-gradient">Resources</span>
          </h2>
          <p className="text-xl text-charcoal-400 max-w-3xl mx-auto">
            Tutorials, career advice, and insights from our experts and
            successful students
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group bg-white rounded-3xl overflow-hidden border border-navy-100 hover:border-purple-200 hover:shadow-xl transition-all"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-purple-500 text-white text-xs font-medium">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-charcoal-400 mb-3">
                  <div className="flex items-center gap-1">
                    <FiUser className="w-4 h-4" />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FiClock className="w-4 h-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-navy-500 mb-3 group-hover:text-electric-500 transition-colors line-clamp-2">
                  {post.title}
                </h3>

                <p className="text-charcoal-400 mb-4 line-clamp-2 leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-charcoal-400">{post.date}</span>
                  <button className="flex items-center gap-2 text-electric-500 font-medium text-sm group/btn">
                    Read More
                    <FiArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button className="btn-secondary">
            View All Posts
            <FiArrowRight className="inline-block ml-2" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
