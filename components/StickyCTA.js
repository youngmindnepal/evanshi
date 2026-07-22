'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiPhone, FiMessageCircle } from 'react-icons/fi';

export default function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      setIsVisible(window.scrollY > heroHeight);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-0 left-0 right-0 z-40"
        >
          <div className="bg-white/90 backdrop-blur-xl border-t border-navy-100 shadow-2xl">
            <div className="container-max py-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="hidden lg:block">
                  <p className="text-navy-500 font-semibold">
                    Ready to transform your career?
                  </p>
                  <p className="text-charcoal-400 text-sm">
                    Limited seats available for upcoming batches
                  </p>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <motion.a
                    href="tel:+919876543210"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-4 py-3 rounded-full bg-gray-100 text-navy-500 font-medium text-sm hover:bg-gray-200 transition-all"
                  >
                    <FiPhone className="w-4 h-4" />
                    <span className="hidden sm:inline">Call Now</span>
                  </motion.a>

                  <motion.a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-500 text-white font-medium text-sm hover:bg-emerald-600 transition-all"
                  >
                    <FiMessageCircle className="w-4 h-4" />
                    <span className="hidden sm:inline">WhatsApp</span>
                  </motion.a>

                  <motion.a
                    href="/apply"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-electric-500 to-cyan-500 text-white font-semibold text-sm hover:shadow-lg transition-all"
                  >
                    Apply Now
                    <FiArrowRight className="w-4 h-4" />
                  </motion.a>

                  <motion.a
                    href="/counseling"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-full border-2 border-navy-500 text-navy-500 font-semibold text-sm hover:bg-navy-500 hover:text-white transition-all"
                  >
                    Free Counseling
                  </motion.a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
