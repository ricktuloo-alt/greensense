import { motion } from 'framer-motion';

export const BackgroundMesh = () => {
  return (
    <div className="fixed inset-0 z-[-10] overflow-hidden bg-[#f4f0ec] pointer-events-none">
      <motion.div
        animate={{
          x: ["0%", "10%", "-10%", "0%"],
          y: ["0%", "-10%", "10%", "0%"],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-[#e8efe2] mix-blend-multiply filter blur-[120px] opacity-70"
      />
      <motion.div
        animate={{
          x: ["0%", "-20%", "20%", "0%"],
          y: ["0%", "20%", "-20%", "0%"],
          scale: [1, 1.1, 1.3, 1],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#dcf2c9] mix-blend-multiply filter blur-[120px] opacity-60"
      />
      <motion.div
        animate={{
          x: ["-10%", "10%", "0%", "-10%"],
          y: ["10%", "0%", "-10%", "10%"],
          scale: [0.9, 1.2, 1, 0.9],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-[20%] left-[40%] w-[30vw] h-[30vw] rounded-full bg-[#1a3c28] mix-blend-multiply filter blur-[120px] opacity-[0.03]"
      />
    </div>
  );
};
