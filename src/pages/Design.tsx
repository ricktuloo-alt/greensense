import { motion } from 'framer-motion';

export const Design = () => {
  return (
    <div className="pt-32 pb-24 px-4 max-w-6xl mx-auto min-h-screen relative z-10 w-full">
      <motion.p
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-[#a3cc39] font-medium tracking-widest uppercase mb-4"
      >
        Hizmet / Tasarım
      </motion.p>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-16">
        <h1 className="text-6xl md:text-7xl font-semibold text-[#1a3c28] mb-6 tracking-tight">Huzuru Tasarlamak.</h1>
        <p className="text-xl text-gray-500 max-w-2xl leading-relaxed">
          Her şaheserin kökeni derin bir anlayışta yatar. Arazi yapınızı, yaşam tarzınızı ve estetik vizyonunuzu titizlikle analiz ederek; mimari hassasiyetin doğal lüks ile organik olarak buluştuğu mekanlar yaratıyoruz.
        </p>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="h-[600px] rounded-[2.5rem] overflow-hidden bg-[#e0ebd1]"
        >
           <img src="https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=1200&q=80" alt="Landscape Design Planning" className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105" />
        </motion.div>
        <div className="flex flex-col justify-center space-y-12 md:pl-8">
           <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
             <h3 className="text-3xl font-medium text-[#1a3c28] mb-4">Mekansal Topoğrafya</h3>
             <p className="text-gray-500 leading-relaxed text-lg">Toprağa şekil vermeden önce akışı belirliyoruz. Mekan mimarlarımız, iç mekanınızın dinginliğinden geniş dış mekan alanlarına kesintisiz bir geçişin taslağını oluşturur.</p>
           </motion.div>
           <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
             <h3 className="text-3xl font-medium text-[#1a3c28] mb-4">Materyal Uyumu</h3>
             <p className="text-gray-500 leading-relaxed text-lg">Organik yaşamı desteklemek ve ön plana çıkarmak için özenle seçilmiş traverten, yıllanmış ahşap ve özel çelik gibi premium peyzaj unsurları.</p>
           </motion.div>
           <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}>
             <h3 className="text-3xl font-medium text-[#1a3c28] mb-4">Işık Ekolojisi</h3>
             <p className="text-gray-500 leading-relaxed text-lg">Aydınlatma son fırça darbesidir. Akşam çöktüğünde dramatik gölgeler ve sıcak bir ışık yayan akıllı aydınlatma sistemleri tasarlıyoruz.</p>
           </motion.div>
        </div>
      </div>
    </div>
  );
};
