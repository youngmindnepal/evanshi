'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CursorGlow() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const mouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', mouseMove);
    return () => window.removeEventListener('mousemove', mouseMove);
  }, []);

  return (
    <>
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-4 w-4 rounded-full bg-electric mix-blend-difference"
        style={{ x: mousePosition.x - 8, y: mousePosition.y - 8 }}
      />
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9998] h-40 w-40 rounded-full bg-cyan/20 blur-3xl"
        style={{ x: mousePosition.x - 80, y: mousePosition.y - 80 }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </>
  );
}
