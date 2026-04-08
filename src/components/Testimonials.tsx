import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    quote: "Green Sense Landscape sadece bahçemizi düzenlemedi; evimizin mimarisini doğayla kusursuz bir şekilde bütünleştiren, nefes kesici bir yaşam alanı şekillendirdi.",
    author: "Elena R.",
    role: "Özel Mülk Sahibi"
  },
  {
    quote: "Ticari avlumuza getirdikleri hassasiyet ve sanat benzersiz. Şehrin ortasında bir vaha yarattılar.",
    author: "Marcus T.",
    role: "Baş Mimar"
  },
  {
    quote: "İlk danışmanlıktan son botanik dokunuşlara kadar tüm süreç son derece profesyonel ve inanılmaz derecede vizyonerdi.",
    author: "Sarah L.",
    role: "Ev Sahibi"
  }
];

export const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-32 bg-[#f4f7f4] w-full flex items-center justify-center overflow-hidden border-t border-[#1a3c28]/5 relative z-10">
      <div className="max-w-4xl mx-auto px-4 text-center w-full">
        <motion.p
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-[#a3cc39] font-medium tracking-widest uppercase mb-12 md:mb-16"
        >
             Müşteri Yorumları
        </motion.p>
        
        <div className="relative h-[300px] md:h-[200px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(4px)" }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute inset-0 flex flex-col items-center justify-center w-full"
            >
              <p className="text-2xl md:text-4xl text-[#1a3c28] font-light leading-relaxed mb-8 px-4">
                "{testimonials[current].quote}"
              </p>
              <div className="flex flex-col items-center gap-2">
                <span className="font-semibold text-lg text-[#10291a]">{testimonials[current].author}</span>
                <span className="text-gray-500 text-sm tracking-widest uppercase">{testimonials[current].role}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-3 mt-12">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-500 cursor-pointer ${current === idx ? 'w-10 bg-[#a3cc39]' : 'bg-gray-300'}`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
