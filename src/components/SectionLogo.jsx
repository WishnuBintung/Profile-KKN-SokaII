import { motion } from 'framer-motion';
import logoAsli from '../assets/logo.png'; 
import { useState } from 'react';

export default function SectionLogo() {
  const [hoveredCard, setHoveredCard] = useState(null);
  // INSTRUKSI ARSITEKTUR: Injeksi yAxis mutlak.
  // 'top' untuk kartu yang berada di atas, 'bottom' untuk kartu yang berada di bawah.
  const filosofiData = [
    {
      id: 1,
      title: "Simbol Gunung",
      desc: "Penjelasan makna gunung yang melambangkan pondasi yang kuat dan tujuan yang tinggi.",
      side: "left",
      yAxis: "top"
    },
    {
      id: 2,
      title: "Simbol Air",
      desc: "Penjelasan makna gelombang air yang melambangkan adaptasi dan aliran kehidupan yang terus bergerak.",
      side: "left",
      yAxis: "bottom"
    },
    {
      id: 3,
      title: "Dedaunan",
      desc: "Penjelasan makna daun yang mengelilingi, melambangkan pertumbuhan, ekologi, dan harmoni dengan alam.",
      side: "right",
      yAxis: "top"
    },
    {
      id: 4,
      title: "Warna Bumi",
      desc: "Penjelasan penggunaan palet warna natural yang memberikan kesan tenang, stabil, dan membumi.",
      side: "right",
      yAxis: "bottom"
    }
  ];

  // Memisahkan data berdasarkan sisi untuk tata letak desktop
  const leftCards = filosofiData.filter(item => item.side === 'left');
  const rightCards = filosofiData.filter(item => item.side === 'right');

  return (
    <section 
      id="logo" 
      className="relative w-full min-h-screen bg-[#EAE3C9] py-24 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Gradasi Cermin Atas */}
      <div className="absolute top-0 left-0 w-full h-[20vh] bg-gradient-to-b from-white to-transparent z-0 pointer-events-none"></div>

      {/* Bola Warna: Opasitas diturunkan sedikit agar tidak merusak kanvas krem */}
      <div className="absolute top-1/2 left-10 md:left-32 -translate-y-1/2 w-80 md:w-[400px] h-80 md:h-[400px] bg-primary/20 rounded-full blur-[80px] -z-10"></div>
      <div className="absolute top-1/2 right-10 md:right-32 -translate-y-1/2 w-80 md:w-[400px] h-80 md:h-[400px] bg-secondary/20 rounded-full blur-[80px] -z-10"></div>

      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-12 flex flex-col items-center">
        
        {/* JUDUL SECTION */}
        <motion.h2 
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-serif text-[36px] md:text-5xl font-bold text-primary mb-12 lg:mb-20 tracking-tight text-center"
        >
          Filosofi Logo
        </motion.h2>

        {/* 
          INSTRUKSI ARSITEKTUR: Grid 3 Kolom.
          Mobile: flex-col (1 kolom bertumpuk). 
          Desktop: grid-cols-3 (Radial/Hub-and-Spoke).
        */}
        <div className="relative w-full grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-center">
          
          {/* 
            GARIS WAKTU MOBILE (MOBILE TIMELINE):
            Garis lurus vertikal di sisi kiri layar yang hanya muncul di layar kecil.
          */}
          <div className="absolute left-[39px] sm:left-[47px] top-[400px] bottom-0 w-[2px] bg-primary/20 lg:hidden -z-10"></div>

          {/* KOLOM TENGAH: LOGO (Tanpa Pembungkus Kaca & Diperbesar) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            /* 
              INSTRUKSI ARSITEKTUR: Elevasi mutlak. 
              z-10 diubah menjadi z-30 untuk memastikan logo memblokir dan menutupi 
              semua garis konektor SVG dari kartu (yang maksimal hanya mencapai z-20).
            */
            className="flex justify-center items-center order-1 lg:order-2 z-30"
          >
            <div className="relative w-80 h-80 lg:w-[450px] lg:h-[450px] flex items-center justify-center">
              <img 
                src={logoAsli} 
                alt="Logo Filosofi" 
                className="w-full h-full object-contain transition-all duration-500 hover:scale-110 drop-shadow-[0_20px_20px_rgba(0,0,0,0.4)] hover:drop-shadow-[0_35px_35px_rgba(0,0,0,0.6)]"
              />
            </div>
          </motion.div>

          {/* KOLOM KIRI: 2 Kartu (Desktop) / Lanjutan Timeline (Mobile) */}
          <div className="flex flex-col gap-6 lg:gap-16 order-2 lg:order-1">
            {leftCards.map((item, index) => {
              // KALKULASI STATE SPOTLIGHT
              const isHovered = hoveredCard === item.id;
              const isNotHovered = hoveredCard !== null && hoveredCard !== item.id;

              return (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  onMouseEnter={() => setHoveredCard(item.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  /* 
                    INSTRUKSI ARSITEKTUR KELAS DINAMIS:
                    - isHovered: Skala naik, bayangan cahaya putih, naik ke atas.
                    - isNotHovered: Skala turun, buram (blur-[3px]), redup (opacity-60), digelapkan (brightness-75).
                  */
                  className={`relative backdrop-blur-2xl border rounded-[2rem] p-6 lg:p-8 ml-12 lg:ml-0 text-left lg:text-right group transition-all duration-500 ease-out
                    ${isHovered 
                      ? 'bg-white/40 border-white/90 shadow-[0_0_40px_rgba(255,255,255,0.6)] scale-105 -translate-y-2 z-20' 
                      : 'bg-white/30 border-white/60 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.1)] z-10'}
                    ${isNotHovered 
                      ? 'opacity-60 blur-[3px] brightness-75 scale-95' 
                      : 'opacity-100 blur-none'}
                  `}
                >
                  <div className={`hidden lg:block absolute w-[100px] xl:w-[140px] h-[80px] xl:h-[120px] -z-10 transition-all duration-500
                    ${item.yAxis === 'top' ? 'top-1/2 -right-[100px] xl:-right-[140px]' : 'bottom-1/2 -right-[100px] xl:-right-[140px]'}
                  `}>
                    <svg className={`w-full h-full overflow-visible transition-colors duration-500 ${isHovered ? 'text-primary' : 'text-primary/30'}`} viewBox="0 0 100 100" preserveAspectRatio="none">
                      {item.yAxis === 'top' ? (
                        <path d="M 0,0 L 40,0 Q 60,0 70,17 L 100,100" fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                      ) : (
                        <path d="M 0,100 L 40,100 Q 60,100 70,83 L 100,0" fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                      )}
                    </svg>
                  </div>
                  
                  <div className="absolute top-1/2 -left-12 -translate-y-1/2 w-4 h-4 rounded-full bg-primary/40 border-2 border-[#EAE3C9] lg:hidden"></div>

                  <h3 className={`font-serif text-xl lg:text-2xl font-bold transition-colors duration-500 mb-3 ${isHovered ? 'text-primary' : 'text-primary/90'}`}>{item.title}</h3>
                  <p className={`font-sans text-sm lg:text-base leading-relaxed font-medium transition-colors duration-500 ${isHovered ? 'text-primary' : 'text-primary/80'}`}>{item.desc}</p>
                </motion.div>
              );
            })}
          </div>

          {/* KOLOM KANAN: 2 Kartu (Desktop) / Lanjutan Timeline (Mobile) */}
          <div className="flex flex-col gap-6 lg:gap-16 order-3 lg:order-3">
            {rightCards.map((item, index) => {
              // KALKULASI STATE SPOTLIGHT
              const isHovered = hoveredCard === item.id;
              const isNotHovered = hoveredCard !== null && hoveredCard !== item.id;

              return (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  onMouseEnter={() => setHoveredCard(item.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  className={`relative backdrop-blur-2xl border rounded-[2rem] p-6 lg:p-8 ml-12 lg:ml-0 text-left group transition-all duration-500 ease-out
                    ${isHovered 
                      ? 'bg-white/40 border-white/90 shadow-[0_0_40px_rgba(255,255,255,0.6)] scale-105 -translate-y-2 z-20' 
                      : 'bg-white/30 border-white/60 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.1)] z-10'}
                    ${isNotHovered 
                      ? 'opacity-60 blur-[3px] brightness-75 scale-95' 
                      : 'opacity-100 blur-none'}
                  `}
                >
                  <div className={`hidden lg:block absolute w-[100px] xl:w-[140px] h-[80px] xl:h-[120px] -z-10 transition-all duration-500
                    ${item.yAxis === 'top' ? 'top-1/2 -left-[100px] xl:-left-[140px]' : 'bottom-1/2 -left-[100px] xl:-left-[140px]'}
                  `}>
                    <svg className={`w-full h-full overflow-visible transition-colors duration-500 ${isHovered ? 'text-primary' : 'text-primary/30'}`} viewBox="0 0 100 100" preserveAspectRatio="none">
                      {item.yAxis === 'top' ? (
                        <path d="M 100,0 L 60,0 Q 40,0 30,17 L 0,100" fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                      ) : (
                        <path d="M 100,100 L 60,100 Q 40,100 30,83 L 0,0" fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                      )}
                    </svg>
                  </div>
                  
                  <div className="absolute top-1/2 -left-12 -translate-y-1/2 w-4 h-4 rounded-full bg-primary/40 border-2 border-[#EAE3C9] lg:hidden"></div>

                  <h3 className={`font-serif text-xl lg:text-2xl font-bold transition-colors duration-500 mb-3 ${isHovered ? 'text-primary' : 'text-primary/90'}`}>{item.title}</h3>
                  <p className={`font-sans text-sm lg:text-base leading-relaxed font-medium transition-colors duration-500 ${isHovered ? 'text-primary' : 'text-primary/80'}`}>{item.desc}</p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}