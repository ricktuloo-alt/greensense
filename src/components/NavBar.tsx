import { motion } from 'framer-motion';
import { MagneticElement } from './MagneticElement';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useTranslation } from 'react-i18next';

export const NavBar = () => {
  const { t } = useTranslation();

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 1, ease: [0.33, 1, 0.68, 1], delay: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 glass-nav py-4 px-6 md:px-12 flex justify-between items-center"
    >
     
      <div className="font-serif text-3xl italic font-bold text-[#1a3c28] tracking-wider">
        <a href="/">
          Green Sense Landscape
        </a>
      </div>
      <div className="hidden md:flex items-center gap-8 lg:gap-12 text-[10px] lg:text-xs uppercase tracking-[0.2em] font-bold text-[#10291a]">
        <MagneticElement><a href="#" className="hover:text-[#a3cc39] transition-colors py-2">{t('nav.philosophy')}</a></MagneticElement>
        <MagneticElement><a href="#" className="hover:text-[#a3cc39] transition-colors py-2">{t('nav.expertise')}</a></MagneticElement>
        <MagneticElement><a href="#" className="hover:text-[#a3cc39] transition-colors py-2">{t('nav.portfolio')}</a></MagneticElement>
      </div>
      <div className="flex items-center gap-4 lg:gap-6">
        <LanguageSwitcher />
        <MagneticElement>
          <button className="hidden sm:block bg-[#1a3c28] text-[#fafafa] px-6 lg:px-8 py-3 rounded-full text-[10px] uppercase tracking-[0.15em] font-bold hover:bg-[#a3cc39] hover:text-[#10291a] transition-colors cursor-pointer soft-earth">
            {t('nav.consultation')}
          </button>
        </MagneticElement>
      </div>
    </motion.nav>
  );
};
