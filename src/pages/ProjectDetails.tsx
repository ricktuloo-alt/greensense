import { useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { projectsData } from '../data/projects';

export const ProjectDetails = () => {
  const { id } = useParams<{ id: string }>();
  
  const project = projectsData.find(p => p.id === id);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="pt-32 pb-24 px-4 max-w-6xl mx-auto min-h-screen relative z-10 w-full">
      <motion.p
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-[#a3cc39] font-medium tracking-widest uppercase mb-4"
      >
        Seçilmiş İşler / {project.category}
      </motion.p>
      
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-12">
        <h1 className="text-5xl md:text-7xl font-semibold text-[#1a3c28] mb-6 tracking-tight line-clamp-2 md:line-clamp-none">{project.title}</h1>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full h-[50vh] md:h-[70vh] rounded-[2.5rem] overflow-hidden bg-[#e0ebd1] mb-16"
      >
        <img 
          src={project.img} 
          alt={project.title} 
          className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105" 
        />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
        <motion.div 
           initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
           className="md:col-span-4 space-y-8"
        >
          <div>
            <h4 className="text-sm tracking-widest text-gray-400 uppercase font-semibold mb-2">Kategori</h4>
            <p className="text-lg text-[#1a3c28] font-medium">{project.category}</p>
          </div>
          <div>
            <h4 className="text-sm tracking-widest text-gray-400 uppercase font-semibold mb-2">Süre</h4>
            <p className="text-lg text-[#1a3c28] font-medium">{project.duration}</p>
          </div>
          <div>
            <h4 className="text-sm tracking-widest text-gray-400 uppercase font-semibold mb-2">Lokasyon</h4>
            <p className="text-lg text-[#1a3c28] font-medium">{project.location}</p>
          </div>
        </motion.div>

        <motion.div 
           initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
           className="md:col-span-8 flex flex-col justify-center"
        >
          <h3 className="text-3xl font-medium text-[#1a3c28] mb-6">Vizyon</h3>
          <p className="text-gray-500 leading-relaxed text-xl md:text-2xl font-light">
            {project.description}
          </p>
        </motion.div>
      </div>
    </div>
  );
};
