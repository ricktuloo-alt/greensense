import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { MagneticElement } from './MagneticElement';
import { RevealText } from './RevealText';
import { useTranslation } from 'react-i18next';

export const Hero = () => {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={ref} className="relative min-h-[120vh] w-full flex items-center overflow-hidden bg-transparent">
      
      {/* 15vw Background Parallax Typography */}
      <motion.div 
        style={{ y: yText }} 
        className="absolute top-[20%] left-[-5%] whitespace-nowrap pointer-events-none z-[-1] opacity-[0.03] md:opacity-[0.02]"
      >
        <span className="font-serif text-[25vw] leading-none text-[#1a3c28]">{t('hero.bg1')}</span>
      </motion.div>
      <motion.div 
        style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]) }} 
        className="absolute top-[50%] right-[-10%] whitespace-nowrap pointer-events-none z-[-1] opacity-[0.03] md:opacity-[0.02]"
      >
        <span className="font-serif text-[20vw] leading-none text-[#1a3c28]">{t('hero.bg2')}</span>
      </motion.div>

      <div className="relative z-20 w-full max-w-[90rem] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center pt-32 pb-20">
        
        {/* Left Side: Typography (Asymmetric) */}
        <div className="md:col-span-7 flex flex-col items-start pr-0 md:pr-8">
          <div className="overflow-hidden mb-6 mt-12 md:mt-0">
            <RevealText 
              text={t('hero.title')}
              className="text-[#1a3c28] text-6xl md:text-[6.5rem] lg:text-[8rem] font-serif tracking-tight leading-[1.05]"
              delay={0.1}
            />
          </div>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-[#10291a]/70 text-lg md:text-xl font-light max-w-lg mb-12 leading-relaxed"
          >
            {t('hero.subtitle')}
          </motion.p>
        </div>

        {/* Right Side: Organic Image Container */}
        <div className="md:col-span-5 relative mt-16 md:mt-0 flex justify-center md:justify-end w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: [0.33, 1, 0.68, 1], delay: 0.2 }}
            className="w-full max-w-[85vw] sm:max-w-md aspect-[4/5] md:aspect-[3/4] relative overflow-hidden organic-shape soft-earth border-4 md:border-8 border-white/50 mx-auto md:mr-0"
          >
            <motion.img 
              style={{ y: yBg }}
              src="/images/hero_garden.png" 
              alt="Luxury Landscaping" 
              className="absolute inset-x-0 top-[-20%] w-full h-[140%] object-cover object-center"
            />
          </motion.div>
          {/* Floating badge */}
          <MagneticElement className="absolute -bottom-10 -left-4 md:-left-12 z-30" strength={0.4}>
            <motion.div
              initial={{ opacity: 0, rotate: -20, scale: 0.5 }}
              animate={{ opacity: 1, rotate: 12, scale: 1 }}
              transition={{ type: "spring", duration: 1.5, delay: 1 }}
              className="w-32 h-32 rounded-full glass-panel flex items-center justify-center p-4 shadow-[0_0_40px_rgba(163,204,57,0.2)] border border-white"
            >
              <div className="text-center">
                 <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-[#1a3c28]">{t('hero.badge1')}</p>                 
              </div>
            </motion.div>
          </MagneticElement>
        </div>
      </div>
    </section>
  );
};
