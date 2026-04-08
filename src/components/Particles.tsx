import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export const Particles = () => {
  const [isMounted, setIsMounted] = useState(false);
  const particles = Array.from({ length: 30 });

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden mix-blend-multiply opacity-50">
      {particles.map((_, i) => {
        const size = Math.random() * 3 + 1;
        const initialX = Math.random() * 100;
        const initialY = Math.random() * 100;
        const duration = Math.random() * 20 + 25;
        const drift = Math.random() > 0.5 ? 15 : -15;

        return (
          <motion.div
            key={i}
            className="absolute rounded-full bg-[#1a3c28]"
            style={{
              width: size,
              height: size,
              left: `${initialX}vw`,
              top: `${initialY}vh`,
            }}
            animate={{
              y: [`${initialY}vh`, `${initialY - 30}vh`, `${initialY}vh`],
              x: [`${initialX}vw`, `${initialX + drift}vw`, `${initialX}vw`],
              opacity: [0, 0.4, 0]
            }}
            transition={{
              duration,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        );
      })}
    </div>
  );
};
