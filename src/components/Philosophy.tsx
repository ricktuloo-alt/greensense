import { motion } from 'framer-motion';
import { RevealText } from './RevealText';
import { useTranslation } from 'react-i18next';

export const Philosophy = () => {
  const { t } = useTranslation();
  return (
    <section className="py-32 md:py-48 w-full flex items-center justify-center relative z-10">
      <div className="max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[#a3cc39] text-xs font-bold tracking-[0.2em] uppercase mb-12"
        >
          {t('philosophy.label')}
        </motion.p>
        
        <RevealText 
          text={t('philosophy.quote')}
          className="text-4xl md:text-6xl font-serif text-[#1a3c28] leading-[1.3] mb-16"
          staggerDelay={0.03}
        />

        <motion.div
           initial={{ opacity: 0, scale: 0.8 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ delay: 0.6 }}
           className="w-px h-16 bg-[#1a3c28]/20 mb-8"
        />

        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           transition={{ delay: 0.8 }}
        >
          <p className="text-[#10291a] text-xs font-bold uppercase tracking-[0.3em]">
            {t('philosophy.author')}
          </p>
        </motion.div>
      </div>
    </section>
  );
};
