import { motion } from 'framer-motion';

export const Build = () => {
  return (
    <div className="pt-32 pb-24 px-4 max-w-6xl mx-auto min-h-screen relative z-10 w-full">
      <motion.p
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-[#a3cc39] font-medium tracking-widest uppercase mb-4"
      >
        Hizmet / Uygulama
      </motion.p>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-16">
        <h1 className="text-6xl md:text-7xl font-semibold text-[#1a3c28] mb-6 tracking-tight">Doğayı Mühendislikle Buluşturmak.</h1>
        <p className="text-xl text-gray-500 max-w-2xl leading-relaxed">
          Kusursuz uygulama değişmez standardımızdır. Usta zanaatkarlarımız ve uzman botanikçilerimiz, her detaya tavizsiz bir dikkat göstererek taslakları nefes alan, fiziksel bir gerçekliğe dönüştürür.
        </p>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20">
        <div className="flex flex-col justify-center space-y-12 md:pr-8 order-2 md:order-1">
           <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
             <h3 className="text-3xl font-medium text-[#1a3c28] mb-4">Toprak İşleri ve Temel</h3>
             <p className="text-gray-500 leading-relaxed text-lg">Her miras yüzeyin altında başlar. Yaşam alanınızın uzun ömürlü olmasını sağlamak için sağlam sulama ağları ve hassas zemin tesviyesi tasarlıyoruz.</p>
           </motion.div>
           <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
             <h3 className="text-3xl font-medium text-[#1a3c28] mb-4">Sert Zemin Ustalığı</h3>
             <p className="text-gray-500 leading-relaxed text-lg">Ustalarımız, nadir ve dayanıklı malzemeler kullanarak avlular, yansıma havuzları ve yapısal temeller inşa eder.</p>
           </motion.div>
           <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}>
             <h3 className="text-3xl font-medium text-[#1a3c28] mb-4">Botanik Kürasyon</h3>
             <p className="text-gray-500 leading-relaxed text-lg">Projenin can damarı. Olgun bitkiler ve nadir bitki örtüsü son derece hassas bir şekilde dikilerek, istenen atmosfer anında yaratılır.</p>
           </motion.div>
        </div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="h-[600px] rounded-[2.5rem] overflow-hidden bg-[#e0ebd1] order-1 md:order-2"
        >
           <img src="https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=1200&q=80" alt="Landscape Architecture Build Phase" className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105" />
        </motion.div>
      </div>
    </div>
  );
};
