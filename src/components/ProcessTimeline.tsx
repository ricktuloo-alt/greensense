import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const steps = [
  { title: "Danışmanlık", desc: "Mekanınızı, vizyonunuzu ve doğal ekosistemi anlamak." },
  { title: "Tasarım", desc: "Kişiye özel mimari ve botanik bir düzen tasarlamak." },
  { title: "Uygulama", desc: "Usta peyzaj ustaları tarafından titizlikle yapılan inşaat ve dikim." },
  { title: "Bakım", desc: "Bahçenizin zaman içinde gelişmesini sağlamak için sürekli bakım." },
];

export const ProcessTimeline = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="py-32 bg-white relative z-10 w-full px-4 overflow-hidden">
      <div className="max-w-4xl mx-auto" ref={containerRef}>
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#a3cc39] font-medium tracking-widest uppercase mb-4"
          >
            Yolculuk
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-semibold text-[#1a3c28]"
          >
            Sürecimiz
          </motion.h2>
        </div>

        <div className="relative pl-8 md:pl-0">
          {/* Background Line */}
          <div className="absolute top-0 bottom-0 left-[27px] md:left-1/2 md:-translate-x-1/2 w-1 bg-gray-100 rounded-full" />
          
          {/* Animated Green Line */}
          <motion.div
            style={{ height: lineHeight }}
            className="absolute top-0 left-[27px] md:left-1/2 md:-translate-x-1/2 w-1 bg-[#a3cc39] rounded-full origin-top"
          />

          <div className="flex flex-col gap-16 md:gap-32 pb-4">
            {steps.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div key={idx} className={`relative flex flex-col md:flex-row items-center w-full ${!isEven ? 'md:flex-row-reverse' : ''}`}>
                  {/* Circle Dot */}
                  <div className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-white border-4 border-[#1a3c28] z-10" />
                  
                  {/* Content Container */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${!isEven ? 'md:pl-16 text-left' : 'md:pr-16 md:text-right'}`}>
                    <motion.div
                      initial={{ opacity: 0, x: !isEven ? 50 : -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6 }}
                      className="bg-[#fcfcfc] p-8 rounded-2xl border border-gray-100 hover:shadow-xl transition-shadow duration-300 relative overflow-hidden group"
                    >
                      <div className="absolute top-0 left-0 w-1 h-full bg-[#1a3c28] scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-bottom" />
                      <span className="text-[#a3cc39] font-bold text-5xl opacity-30 mb-2 block">{`0${idx + 1}`}</span>
                      <h3 className="text-2xl font-bold text-[#1a3c28] mb-3">{step.title}</h3>
                      <p className="text-gray-500 leading-relaxed text-lg">{step.desc}</p>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
