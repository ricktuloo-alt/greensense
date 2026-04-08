import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Sprout, Paintbrush, Hammer } from 'lucide-react';
import { Link } from 'react-router-dom';

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const services = [
  {
    title: "Tasarım",
    desc: "Mimari hassasiyet ve botanik vizyonun buluşması.",
    icon: Paintbrush,
    path: "/services/design"
  },
  {
    title: "Uygulama",
    desc: "Özenli uygulama ve premium malzemeler.",
    icon: Hammer,
    path: "/services/build"
  },
  {
    title: "Bakım",
    desc: "Yatırımınızı kusursuz olgunluğa ulaştırmak için beslemek.",
    icon: Sprout,
    path: "/services/maintain"
  }
];

export const Services = () => {
  return (
    <section className="py-24 bg-[#fafafa] relative z-10 w-full px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
           <div>
             <motion.p
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="text-[#a3cc39] font-medium tracking-widest uppercase mb-4"
             >
               Expertise
             </motion.p>
             <motion.h2
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.2 }}
               className="text-4xl md:text-5xl font-semibold text-[#1a3c28]"
             >
               Our Services
             </motion.h2>
           </div>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            visible: { transition: { staggerChildren: 0.2 } }
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {services.map((service, idx) => (
            <motion.div
               key={idx}
               variants={cardVariants}
               whileHover="hover"
            >
              <Link to={service.path} className="group relative p-10 bg-white border border-gray-100 rounded-2xl cursor-pointer overflow-hidden transition-colors duration-500 hover:bg-[#1a3c28] block w-full h-full">
                <div className="relative z-10 flex flex-col h-full">
                  <motion.div 
                    className="w-14 h-14 bg-[#f4f8f4] group-hover:bg-[#a3cc39]/20 rounded-full flex items-center justify-center mb-8 transition-colors duration-500"
                    variants={{
                      hover: { scale: 1.1, rotate: 5 }
                    }}
                  >
                    <service.icon className="w-6 h-6 text-[#1a3c28] group-hover:text-[#a3cc39] transition-colors duration-500" />
                  </motion.div>
                  <h3 className="text-2xl font-semibold text-[#1a3c28] group-hover:text-[#fafafa] transition-colors duration-500 mb-4">{service.title}</h3>
                  <p className="text-gray-500 group-hover:text-gray-300 transition-colors duration-500 leading-relaxed max-w-[250px]">{service.desc}</p>
                  <motion.div 
                     className="mt-12 pt-4 flex items-center text-[#1a3c28] group-hover:text-[#a3cc39] font-medium transition-colors duration-500"
                     variants={{ hover: { x: 10 } }}
                  >
                    Keşfet <span className="ml-2">→</span>
                  </motion.div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
