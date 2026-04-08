import { useTranslation } from 'react-i18next';

export const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  return (
    <div className="flex gap-1 text-[10px] font-bold tracking-widest bg-white/40 rounded-full border border-white/50 p-1">
  {['tr', 'en', 'ru'].map((lng) => (
    <button
      key={lng}
      onClick={() => i18n.changeLanguage(lng)}
      className={`px-3 py-2 rounded-full transition-colors uppercase ${
        i18n.resolvedLanguage === lng 
          ? 'bg-[#1a3c28] text-white' 
          : 'text-[#1a3c28] hover:bg-white'
      }`}
    >
      {lng}
    </button>
  ))}
</div>
  );
};
