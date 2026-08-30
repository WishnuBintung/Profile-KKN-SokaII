import { motion } from 'framer-motion';
import logoAsli from '../assets/logo.png'; 

export default function SectionLogo() {
  return (
    <section 
      id="logo" 
      className="relative w-full min-h-screen bg-gray-200 bg-[linear-gradient(to_right,#80808025_1px,transparent_1px),linear-gradient(to_bottom,#80808025_1px,transparent_1px)] bg-[size:80px_80px] py-20 flex items-center justify-center overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-[20vh] bg-gradient-to-b from-white to-transparent z-0 pointer-events-none"></div>

      <div className="absolute top-1/2 left-10 md:left-32 -translate-y-1/2 w-80 md:w-[400px] h-80 md:h-[400px] bg-primary/40 rounded-full blur-[80px] -z-10"></div>
      <div className="absolute top-1/2 right-10 md:right-32 -translate-y-1/2 w-80 md:w-[400px] h-80 md:h-[400px] bg-secondary/30 rounded-full blur-[80px] -z-10"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
        
        <motion.div 
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          // REVISI MUTLAK: once: false memaksa animasi berulang tanpa batas
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center md:justify-center"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center p-2">
            <img 
              src={logoAsli} 
              alt="Logo Filosofi" 
              className="w-full h-full object-contain transition-all duration-500 hover:scale-110 drop-shadow-[0_20px_20px_rgba(0,0,0,0.6)] hover:drop-shadow-[0_35px_35px_rgba(0,0,0,0.8)]"
            />
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          // REVISI MUTLAK: once: false diterapkan ke kartu teks
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="text-center md:text-left flex flex-col justify-center"
        >
          <h2 className="font-serif text-[36px] md:text-5xl font-bold text-primary mb-6 tracking-tight">
            Filosofi Logo
          </h2>
          
          <div className="bg-white/20 backdrop-blur-2xl border border-white/90 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.15)] rounded-[2rem] p-6 md:p-8 space-y-4 font-sans text-base md:text-lg text-primary/80 leading-relaxed font-medium">
            <p>
              Blabla blabla blabla blabla blabla blabla blabla blabla blabla blabla blabla blabla blabla blabla blabla blabla blabla blabla blabla blabla.
            </p>
            <p>
              Blabla blabla blabla blabla blabla blabla blabla blabla blabla blabla blabla blabla blabla blabla blabla blabla blabla blabla blabla blabla blabla blabla blabla blabla.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}