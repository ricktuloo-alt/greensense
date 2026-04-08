import { motion } from 'framer-motion';

export const RevealText = ({ 
  text, 
  className = "", 
  delay = 0,
  staggerDelay = 0.05
}: { 
  text: string, 
  className?: string, 
  delay?: number,
  staggerDelay?: number 
}) => {
  const words = text.split(" ");
  
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: staggerDelay, delayChildren: delay },
    },
  };

  const child = {
    visible: { 
      opacity: 1, 
      y: 0, 
      rotateX: 0,
      filter: "blur(0px)", 
      transition: { type: "spring" as const, damping: 20, stiffness: 100 } 
    },
    hidden: { 
      opacity: 0, 
      y: 40, 
      rotateX: -45,
      filter: "blur(8px)" 
    },
  };

  return (
    <motion.div
      style={{ overflow: "hidden", display: "inline-flex", flexWrap: "wrap", columnGap: "0.25em" }}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className={className}
    >
      {words.map((word, index) => (
        <motion.span variants={child} key={index} className="inline-block relative">
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
};
