import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { projectsData } from '../data/projects';

export const Collection = () => {
  return (
    <div className="pt-32 pb-24 px-4 max-w-6xl mx-auto min-h-screen relative z-10 w-full">
      <motion.p
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-[#a3cc39] font-medium tracking-widest uppercase mb-4"
      >
        Portfolyo / Tüm Projeler
      </motion.p>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-16">
        <h1 className="text-6xl md:text-7xl font-semibold text-[#1a3c28] mb-6 tracking-tight">Koleksiyon.</h1>
        <p className="text-xl text-gray-500 max-w-2xl leading-relaxed">
          Tamamladığımız tüm eşsiz yaşam alanları ve zamansız peyzaj projeleri. Vizyonumuzun gerçeğe dönüştüğü her bir eseri keşfedin.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-16">
        {projectsData.map((project, idx) => (
          <motion.div 
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + (idx * 0.1) }}
            className="group relative cursor-pointer"
          >
            <Link to={`/portfolio/${project.id}`} className="block w-full">
              <div className="overflow-hidden rounded-[2.5rem] bg-[#e0ebd1] relative w-full h-[450px]">
                <div className="absolute inset-0 bg-gradient-to-t from-[#10291a]/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-700 z-10" />
                <img 
                  src={project.img} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105" 
                />
                
                <div className="absolute bottom-0 left-0 p-8 z-20 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700 ease-out">
                  <p className="text-[#a3cc39] font-bold tracking-[0.2em] uppercase text-[10px] mb-2">{project.category}</p>
                  <div className="flex justify-between items-end">
                    <h3 className="text-3xl font-serif text-white">{project.title}</h3>
                    <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center transform group-hover:rotate-45 group-hover:bg-white/10 transition-all duration-500 backdrop-blur-sm">
                      <span className="text-white">↗</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
