import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// INSTRUKSI ARSITEKTUR: Impor pangkalan data JSON
import siteData from '../data/siteData.json';
import fotoGrup from '../assets/section-anggota/foto-grup.jpg';

export default function SectionAnggota() {
  // Mengekstrak array anggota dari struktur JSON
  const anggotaData = siteData.anggota;

  const [activeIndex, setActiveIndex] = useState(0);
  const activeMember = anggotaData[activeIndex];

  // Fungsi Navigasi Terkendali
  const handleNext = () => {
    setActiveIndex((prev) => (prev === anggotaData.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? anggotaData.length - 1 : prev - 1));
  };

  return (
    <section 
      id="anggota" 
      className="relative w-full min-h-screen lg:h-screen bg-[#EAE3C9] pt-24 lg:pt-24 pb-12 flex flex-col items-center lg:justify-start justify-center overflow-hidden scroll-mt-10"
    >
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-12 flex flex-col items-center">
        
        <motion.h2 
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-serif text-[36px] md:text-5xl font-bold text-primary mb-6 lg:mb-8 tracking-tight text-center"
        >
          Anggota Kelompok
        </motion.h2>

        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* KOLOM KIRI (KOLOM VISUAL - 7 Grid Desktop) */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col w-full"
          >
            <div className="relative w-full h-full aspect-[4/3] lg:aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white/50 bg-gray-900">
              
              {/* LAPISAN DASAR (FOTO GRUP UTUH GELAP) */}
              <div className="absolute inset-0 flex items-center justify-center bg-black">
                {/* 
                  Nantinya, ganti src dengan variabel gambar grup utuh Anda.
                  Efek opacity-40 dan grayscale memaksanya menjadi redup/gelap.
                */}
                <img 
                  src={fotoGrup} 
                  alt="Grup KKN" 
                  className="w-full h-full object-cover opacity-40 grayscale"
                />
              </div>

              {/* LAPISAN POTONGAN INDIVIDU YANG MENYALA */}
              {anggotaData.map((member, index) => (
                <div 
                  key={member.id}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out
                    ${activeIndex === index ? 'opacity-100 z-10' : 'opacity-0 z-0'}
                  `}
                >
                  <img 
                    src={member.foto_cutout_url} 
                    alt={`Siluet ${member.nama}`} 
                    className="w-full h-full object-cover drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]"
                  />
                </div>
              ))}
            </div>

            {/* KONTROL NAVIGASI MOBILE */}
            <div className="flex lg:hidden items-center justify-between mt-6 px-4">
              <button onClick={handlePrev} className="px-6 py-2 bg-white/50 backdrop-blur-md rounded-full text-primary font-bold border border-white/80 shadow-sm active:scale-95 transition-all">
                Sebelumnya
              </button>
              <span className="font-sans font-bold text-primary/70">
                {activeIndex + 1} / {anggotaData.length}
              </span>
              <button onClick={handleNext} className="px-6 py-2 bg-primary text-[#EAE3C9] rounded-full font-bold shadow-md active:scale-95 transition-all">
                Selanjutnya
              </button>
            </div>
          </motion.div>

          {/* KOLOM KANAN (KOLOM INFORMASI - 5 Grid Desktop) */}
          <div className="lg:col-span-5 flex flex-col justify-center h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMember.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="bg-white/30 backdrop-blur-2xl border border-white/60 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] rounded-[2rem] p-8 lg:p-10 flex flex-col items-center lg:items-start text-center lg:text-left"
              >
                {/* FOTO PROFIL CLOSE-UP */}
                <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-full mb-6 border-4 border-white shadow-lg overflow-hidden bg-gray-200">
                   <img 
                      src={activeMember.foto_url} 
                      alt={activeMember.nama} 
                      className="w-full h-full object-cover"
                   />
                </div>

                <h3 className="font-serif text-2xl lg:text-3xl font-bold text-primary mb-2">
                  {activeMember.nama}
                </h3>
                <span className="inline-block px-4 py-1 bg-primary/10 text-primary font-bold text-sm rounded-full mb-6 border border-primary/20">
                  {activeMember.peran}
                </span>
                
                <p className="font-sans text-base lg:text-lg text-primary/80 leading-relaxed font-medium min-h-[100px]">
                  "{activeMember.kutipan}"
                </p>

                {/* KONTROL NAVIGASI DESKTOP */}
                <div className="hidden lg:flex items-center gap-4 mt-8 w-full justify-start">
                  <button onClick={handlePrev} className="w-12 h-12 flex items-center justify-center bg-white/50 backdrop-blur-md rounded-full text-primary font-bold border border-white/80 shadow-sm hover:bg-white transition-all hover:scale-105 active:scale-95">
                    &larr;
                  </button>
                  <span className="font-sans font-bold text-primary/70 min-w-[3rem] text-center">
                    {activeIndex + 1} / {anggotaData.length}
                  </span>
                  <button onClick={handleNext} className="w-12 h-12 flex items-center justify-center bg-primary text-[#EAE3C9] rounded-full font-bold shadow-md hover:brightness-110 transition-all hover:scale-105 active:scale-95">
                    &rarr;
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}