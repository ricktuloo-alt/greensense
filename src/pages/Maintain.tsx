import { motion } from 'framer-motion';

export const Maintain = () => {
  return (
    <div className="pt-32 pb-24 px-4 max-w-6xl mx-auto min-h-screen relative z-10 w-full">
      <motion.p
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-[#a3cc39] font-medium tracking-widest uppercase mb-4"
      >
        Hizmet / Bakım
      </motion.p>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="max-w-2xl">
          <h1 className="text-6xl md:text-7xl font-semibold text-[#1a3c28] mb-6 tracking-tight">Kusursuzluğu Korumak.</h1>
          <p className="text-xl text-gray-500 leading-relaxed">
            Bir sığınak asla tam olarak bitmez; sadece evrim geçirir. Elit bakım programlarımız, yaşayan yatırımınızın yıllar içinde kusursuz bir olgunluğa ulaşmasını garanti eder.
          </p>
        </div>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="p-10 rounded-[2rem] bg-white border border-gray-100 shadow-sm">
           <h3 className="text-2xl font-medium text-[#1a3c28] mb-4">Bahçe Sanatı</h3>
           <p className="text-gray-500 leading-relaxed">Sertifikalı uzmanlar tarafından yapılan mevsimsel budama, estetik şekillendirme ve kapsamlı bitki sağlığı takibi.</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="p-10 rounded-[2rem] bg-[#1a3c28] text-white">
           <h3 className="text-2xl font-medium mb-4 text-[#fafafa]">Toprak ve İklim</h3>
           <p className="text-gray-300 leading-relaxed">Canlı bir ekosistemi korumak için gelişmiş besin dengelemesi, mikro iklim ayarlamaları ve tamamen organik haşere yönetimi.</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="p-10 rounded-[2rem] bg-white border border-gray-100 shadow-sm">
           <h3 className="text-2xl font-medium text-[#1a3c28] mb-4">Sistem Optimizasyonu</h3>
           <p className="text-gray-500 leading-relaxed">Değişen mevsimsel dinamiklere ve doğal büyümeye sorunsuz bir şekilde uyum sağlamak için sulama ve aydınlatma sistemlerinin sürekli kalibrasyonu.</p>
        </motion.div>
      </div>
      <motion.div 
         initial={{ opacity: 0 }}
         animate={{ opacity: 1 }}
         transition={{ delay: 0.7, duration: 1 }}
         className="w-full h-[400px] mt-16 rounded-[2.5rem] overflow-hidden bg-[#e0ebd1]"
      >
         <img src="https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=1200&q=80" alt="Sanctuary Maintenance" className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105" />
      </motion.div>
    </div>
  );
};
