'use client';
import { motion } from 'framer-motion';

export default function SectionHeading({
  tagline,
  title,
  subtitle,
  center = true,
}) {
  return (
    <div
      className={`flex flex-col gap-4 mb-16 ${
        center ? 'items-center text-center' : 'items-start text-left'
      }`}
    >
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-electric bg-electric/10 rounded-full"
      >
        {tagline}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="font-display text-4xl md:text-6xl font-bold tracking-tight text-navy max-w-4xl"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-lg text-navy/60 max-w-2xl"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
