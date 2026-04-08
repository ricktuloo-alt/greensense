import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { RevealText } from './RevealText';
import { MagneticElement } from './MagneticElement';

import { Link } from 'react-router-dom';
import { projectsData } from '../data/projects';

export const Portfolio = () => {
  return (
    <section className="py-24 md:py-40 w-full relative z-10">
      <div className="max-w-[100rem] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div>
            <motion.p
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="text-[#a3cc39] text-xs font-bold tracking-[0.2em] uppercase mb-4"
             >
             </motion.p>
             <RevealText 
               text="Başyapıtlar."
               className="text-m md:text-[5rem] font-serif text-[#1a3c28] leading-[1]"
             />
          </div>
            <Link to="/collection">
              <button className="border border-[#1a3c28]/20 bg-white/50 backdrop-blur-md text-[#1a3c28] hover:border-[#1a3c28] hover:bg-[#1a3c28] hover:text-white transition-all duration-500 px-8 py-4 rounded-full font-bold text-[10px] tracking-widest uppercase cursor-pointer relative overflow-hidden group">
                <span className="relative z-10">Koleksiyonu İncele</span>
              </button>
            </Link>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 auto-rows-[minmax(0,1fr)] gap-6 md:gap-8">
          {projectsData.map((project, idx) => {
            const colSpan = idx === 0 ? "md:col-span-5" : idx === 1 ? "md:col-span-7" : idx === 2 ? "md:col-span-7" : "md:col-span-5";
            const rowSpan = "md:row-span-1";
            
            return (
              <Link to={`/portfolio/${project.id}`} key={idx} className={`${colSpan} ${rowSpan} block w-full h-full`}>
                <ProjectCard 
                  project={project} 
                  index={idx} 
                  className="w-full h-full" 
                />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const ProjectCard = ({ project, index, className }: { project: any, index: number, className: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${(index % 2 + 1) * 10}%`, `${(index % 2 + 1) * 10}%`]);

  return (
    <motion.div
       initial={{ opacity: 0, y: 50 }}
       whileInView={{ opacity: 1, y: 0 }}
       viewport={{ once: true, margin: "-100px" }}
       transition={{ duration: 0.8, delay: (index % 2) * 0.1 }}
       className={`relative group cursor-pointer h-full min-h-[450px] md:min-h-[500px] lg:min-h-[600px] w-full ${className}`}
    >
      <div ref={ref} className="overflow-hidden rounded-[40px] h-full w-full relative bg-[#1a3c28]/5 border border-white soft-earth transform-gpu">
        <div className="absolute inset-0 bg-gradient-to-t from-[#10291a]/90 via-[#10291a]/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-700 z-10" />
        
        <motion.img 
          src={project.img} 
          alt={project.title}
          style={{ y }}
          className="absolute inset-x-0 top-[-20%] w-full h-[140%] object-cover object-center scale-100 group-hover:scale-105 transition-transform duration-[1.5s] ease-out pointer-events-none"
        />
        
        <div className="absolute bottom-0 left-0 p-8 md:p-10 z-20 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700 ease-out">
           <div className="overflow-hidden mb-3">
             <motion.p 
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               viewport={{ once: true }}
               className="text-[#a3cc39] font-bold tracking-[0.2em] uppercase text-[10px]"
             >
               {project.category}
             </motion.p>
           </div>
           <div className="flex justify-between items-end w-full">
             <h3 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white leading-tight pr-4">{project.title}</h3>
             <div className="w-12 h-12 flex-shrink-0 rounded-full border border-white/30 flex items-center justify-center transform group-hover:rotate-45 group-hover:bg-white/10 transition-all duration-500 backdrop-blur-sm">
                <span className="text-white text-lg font-light">↗</span>
             </div>
           </div>
        </div>
      </div>
    </motion.div>
  );
};
