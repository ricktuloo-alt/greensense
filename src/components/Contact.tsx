import { motion } from 'framer-motion';
import { MagneticElement } from './MagneticElement';
import { RevealText } from './RevealText';

export const Contact = () => {
  return (
    <section className="relative pt-40 pb-20 w-full text-[#10291a] z-10 overflow-hidden">
      
      {/* Heavily blurred background blob specific to contact */}
      <div className="absolute inset-0 z-[-1] pointer-events-none overflow-hidden flex items-center justify-center">
        <div className="w-[120vw] h-[120vw] rounded-full bg-gradient-to-b from-[#e8efe2] to-[#c2e5a3] opacity-60 filter blur-[150px] mix-blend-multiply" />
      </div>

      <div className="max-w-[85rem] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          <div className="lg:col-span-5">
            <motion.p
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="text-[#a3cc39] text-xs font-bold tracking-[0.2em] uppercase mb-6"
             >
               06 // İletişim
            </motion.p>
            <RevealText 
              text="Projenize Başlayın."
              className="text-6xl md:text-[6rem] font-serif leading-[1.05] tracking-tight mb-8"
            />
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-[#10291a]/60 text-lg md:text-xl mb-12 max-w-lg leading-relaxed"
            >
              Vizyonunuzu paylaşmak ve özel danışmanlık talep etmek için usta tasarımcılarımıza ulaşın.
            </motion.p>

            <motion.div 
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               viewport={{ once: true }}
               transition={{ delay: 0.4 }}
               className="flex flex-col gap-8 text-[#1a3c28]"
            >
               <div className="flex flex-col">
                 <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#40916c] mb-2">Elektronik Posta</span>
                   <a href="mailto:test@greensenselandscape.com" className="hover:text-[#40916c] transition-colors text-2xl font-serif italic cursor-pointer">test@greensenselandscape.com</a>
               </div>
               <div className="flex flex-col">
                 <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#40916c] mb-2">Direkt Hat</span>
                   <a href="tel:+18005553333" className="hover:text-[#40916c] transition-colors text-2xl font-serif italic cursor-pointer">+90 (533) 333 33 33</a>
               </div>
            </motion.div>
          </div>

          <div className="lg:col-span-7 w-full perspective-1000">
            <motion.div
              initial={{ opacity: 0, rotateY: -10, x: 50 }}
              whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, type: "spring", damping: 20, delay: 0.2 }}
              className="glass-panel p-8 md:p-14 rounded-[40px] soft-earth transform-gpu bg-white/50"
            >
              <form className="flex flex-col gap-10">
                <div className="flex flex-col gap-3 relative group">
                  <label className="text-[10px] font-bold text-[#10291a]/50 tracking-[0.2em] uppercase transition-colors group-focus-within:text-[#1a3c28]">İsim</label>
                  <input 
                    type="text" 
                    className="bg-transparent border-b border-[#1a3c28]/20 pb-3 outline-none focus:border-[#a3cc39] transition-colors text-[#1a3c28] text-xl rounded-none w-full font-serif italic"
                    placeholder="Örn., Ali Yılmaz"
                  />
                </div>
                <div className="flex flex-col gap-3 relative group">
                  <label className="text-[10px] font-bold text-[#10291a]/50 tracking-[0.2em] uppercase transition-colors group-focus-within:text-[#1a3c28]">E-posta</label>
                  <input 
                    type="email" 
                    className="bg-transparent border-b border-[#1a3c28]/20 pb-3 outline-none focus:border-[#a3cc39] transition-colors text-[#1a3c28] text-xl rounded-none w-full font-serif italic"
                    placeholder="ornek@eposta.com"
                  />
                </div>
                <div className="flex flex-col gap-3 relative group">
                  <label className="text-[10px] font-bold text-[#10291a]/50 tracking-[0.2em] uppercase transition-colors group-focus-within:text-[#1a3c28]">Mesaj</label>
                  <textarea 
                    rows={4}
                    className="bg-transparent border-b border-[#1a3c28]/20 pb-3 outline-none focus:border-[#a3cc39] transition-colors text-[#1a3c28] text-xl resize-none rounded-none w-full font-serif italic"
                    placeholder="Vizyonunuzu detaylandırın..."
                  />
                </div>
                
                  <button 
                    type="button"
                    className="w-full bg-[#1a3c28] text-[#fafafa] font-bold tracking-[0.2em] text-[10px] uppercase py-6 rounded-[20px] hover:bg-[#a3cc39] hover:text-[#1a3c28] transition-colors duration-500 cursor-pointer flex items-center justify-center group soft-earth"
                  >
                    Talebi Gönder <span className="ml-4 group-hover:translate-x-3 transition-transform">→</span>
                  </button>
              </form>
            </motion.div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-32 pt-10 border-t border-[#1a3c28]/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[#10291a]/50 text-xs">
          <p className="tracking-wide">© {new Date().getFullYear()} Green Sense Landscape. Tüm hakları saklıdır.</p>
          <div className="flex gap-8 tracking-[0.2em] uppercase font-bold">
            <a href="#" className="hover:text-[#a3cc39] transition-colors py-2 cursor-pointer">Instagram</a>
            <a href="#" className="hover:text-[#a3cc39] transition-colors py-2 cursor-pointer">Facebook</a>
          </div>
        </div>
      </div>
    </section>
  );
};
