import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export const BeforeAfter = () => {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const [isDragging, setIsDragging] = useState(false);
  const xPercent = useMotionValue(50);
  const clipPath = useTransform(xPercent, (val) => `inset(0 ${100 - val}% 0 0)`);

  // 3D Tilt Logic
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  
  const rotateX = useTransform(mouseY, [0, 1], [8, -8]);
  const rotateY = useTransform(mouseX, [0, 1], [-8, 8]);

  const springX = useSpring(rotateX, { stiffness: 100, damping: 30 });
  const springY = useSpring(rotateY, { stiffness: 100, damping: 30 });

  const handlePointerMove = (e: React.PointerEvent) => {
    // Slider logic
    if (isDragging && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const xPos = e.clientX - rect.left;
      const percentage = Math.max(0, Math.min(100, (xPos / rect.width) * 100));
      xPercent.set(percentage);
    }
    
    // Tilt logic
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const mx = (e.clientX - rect.left) / rect.width;
      const my = (e.clientY - rect.top) / rect.height;
      mouseX.set(mx);
      mouseY.set(my);
    }
  };

  const handlePointerLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  useEffect(() => {
    const handleUp = () => setIsDragging(false);
    window.addEventListener('pointerup', handleUp);
    return () => window.removeEventListener('pointerup', handleUp);
  }, []);

  return (
    <section className="py-24 md:py-40 w-full overflow-hidden relative z-10" style={{ perspective: "1500px" }}>
      <div className="max-w-[85rem] mx-auto px-6 md:px-12 flex flex-col md:flex-row gap-16 md:gap-24 items-center">
        
        {/* Left: Text */}
        <div className="w-full md:w-5/12 pr-0 md:pr-8 border-l border-[#1a3c28]/10 pl-8">
           <motion.p
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-[#a3cc39] text-xs font-bold tracking-[0.2em] uppercase mb-6"
           >
             {t('beforeAfter.label')}
           </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-serif text-[#1a3c28] mb-8 leading-[1]"
          >
            {t('beforeAfter.title')} <span className="italic block mt-2 text-[#10291a]/40">{t('beforeAfter.titleStrong')}</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-[#10291a]/60 text-lg leading-relaxed mb-8 max-w-md"
          >
            {t('beforeAfter.body')}
          </motion.p>
        </div>

        {/* Right: 3D Tilt Slider within a Bento shape */}
        <div className="w-full md:w-7/12" style={{ perspective: "1200px" }}>
          <motion.div
            ref={cardRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            style={{ rotateX: springX, rotateY: springY, transformStyle: "preserve-3d" }}
            className="w-full bg-[#fafafa]/80 backdrop-blur-md p-4 pb-6 md:p-6 md:pb-8 rounded-[40px] soft-earth touch-none border border-white shadow-[0_30px_60px_-20px_rgba(26,60,40,0.1)] transition-transform duration-700 ease-out"
          >
            <div 
              className="relative w-full aspect-[4/3] rounded-[30px] overflow-hidden cursor-ew-resize select-none transform-gpu shadow-inner bg-[#1a3c28]/5"
              ref={containerRef}
              onPointerDown={() => setIsDragging(true)}
            >
              {/* Before Image */}
              <img 
                src="/images/before_yard.png" 
                alt="Before" 
                className="absolute inset-0 w-full h-full object-cover pointer-events-none filter sepia-[0.2] contrast-125"
              />
              <div className="absolute top-6 left-6 glass-panel text-white px-5 py-2 rounded-full font-bold text-[10px] tracking-widest z-10 uppercase">{t('beforeAfter.before')}</div>

              {/* After Image */}
              <motion.div 
                className="absolute inset-0 z-20 pointer-events-none"
                style={{ clipPath }}
              >
                <img 
                  src="/images/after_yard.png" 
                  alt="After" 
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />
                <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md text-[#1a3c28] px-5 py-2 rounded-full font-bold text-[10px] tracking-widest uppercase shadow-lg border border-[#a3cc39]/20">{t('beforeAfter.after')}</div>
              </motion.div>

              {/* Slider Handle */}
              <motion.div
                className="absolute top-0 bottom-0 w-[2px] bg-white/50 backdrop-blur cursor-ew-resize z-30 flex items-center justify-center shadow-[0_0_10px_rgba(0,0,0,0.2)]"
                style={{ left: useTransform(xPercent, val => `${val}%`), x: "-50%" }}
              >
                <div className={`absolute w-14 h-14 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.2)] transition-transform duration-300 border border-[#a3cc39]/30 ${isDragging ? 'scale-90 bg-[#fafafa]' : 'scale-100 hover:scale-110'}`}>
                  <div className="flex gap-1.5 opacity-60">
                    <div className="w-0.5 h-4 bg-[#1a3c28] rounded-full" />
                    <div className="w-0.5 h-4 bg-[#1a3c28] rounded-full" />
                  </div>
                </div>
              </motion.div>
            </div>
            
            {/* Bento metadata text */}
            <div className="mt-6 flex justify-between items-center px-4">
              <span className="text-[#10291a]/40 text-[10px] font-bold uppercase tracking-widest">{t('beforeAfter.estate')}</span>
              <span className="text-[#a3cc39] text-[10px] font-bold uppercase tracking-widest">{t('beforeAfter.duration')}</span>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};
