import siteData from '../data/siteData.json';
import bgHero from '../assets/bg-hero.JPG';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import { motion } from 'framer-motion';
import SectionLogo from '../components/SectionLogo';

export default function Home() {
  const { identitas } = siteData;
  const tempGallery = [
    "https://picsum.photos/seed/kkn1/800/450",
    "https://picsum.photos/seed/kkn2/800/450",
    "https://picsum.photos/seed/kkn3/800/450",
    "https://picsum.photos/seed/kkn4/800/450",
    "https://picsum.photos/seed/kkn5/800/450",
    "https://picsum.photos/seed/kkn6/800/450",
  ];

  return (
    <main className="w-full">
      <section 
        // 1. INJEKSI ID MUTLAK: Wajib untuk target Scroll Spy Navbar
        id="beranda"
        className="relative w-full h-screen flex flex-col justify-center pb-[300px] md:pb-0 md:justify-start items-center overflow-hidden bg-light md:pt-32 bg-no-repeat bg-cover bg-[position:center_30%] md:bg-cover md:bg-[position:center_20%]"
        style={{ backgroundImage: `url(${bgHero})` }}
      >
        <div className="absolute inset-0 backdrop-blur-[3px] bg-white/10 md:backdrop-blur-none md:bg-transparent z-0 transition-all duration-300"></div>
        <div className="absolute top-0 left-0 w-full h-[60vh] md:h-[70vh] bg-gradient-to-b from-light via-light/80 to-transparent z-0"></div>

        <div className="relative z-10 max-w-4xl w-full mx-6 px-4 md:px-10 text-center ">
          {/* 2. REVISI ANIMASI: animate diubah menjadi whileInView, dan disuntikkan viewport once: false */}
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
            className="font-serif text-[42px] sm:text-4xl md:text-6xl font-bold text-primary mb-4 md:mb-4 tracking-tight drop-shadow-sm leading-tight md:leading-normal"
          >
            {identitas.namaKelompok}
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
            className="font-sans text-base sm:text-lg md:text-lg font-medium text-primary/90 max-w-2xl mx-auto leading-relaxed"
          >
            {identitas.deskripsiSingkat}
          </motion.p>
        </div>

        <motion.div 
          initial={{ y: 100 }}
          whileInView={{ y: 0 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 60, damping: 20 }}
          className="absolute bottom-24 md:bottom-10 left-0 w-full z-20 px-4 md:px-8"
        >
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ delay: 0.7, duration: 1, ease: "easeInOut" }}
            className="max-w-7xl mx-auto p-4 md:p-6 bg-white/20 backdrop-blur-md border border-white/30 shadow-2xl rounded-3xl"
          >
            <div className="relative w-full rounded-xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
              <Swiper
                modules={[Autoplay]}
                autoplay={{ delay: 0, disableOnInteraction: false, pauseOnMouseEnter: true }}
                speed={4000} 
                loop={true} 
                grabCursor={true} 
                breakpoints={{
                  320: { slidesPerView: 1.5, spaceBetween: 16 }, 
                  768: { slidesPerView: 3, spaceBetween: 24 },   
                  1024: { slidesPerView: 4, spaceBetween: 24 },  
                }}
                className="w-full [&_.swiper-wrapper]:!ease-linear"
              >
                {tempGallery.map((src, index) => (
                  <SwiperSlide key={index}>
                    <div className="relative w-full aspect-[4/3] md:aspect-video rounded-xl overflow-hidden border-2 border-transparent hover:border-white/50 transition-colors shadow-sm group">
                      <img src={src} alt={`Dokumentasi ${index + 1}`} className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </motion.div>
        </motion.div>

        {/* REVISI MUTLAK: z-30 diubah menjadi z-10 */}
      <div className="absolute bottom-0 left-0 w-full h-[20vh] bg-gradient-to-t from-white to-transparent z-10 pointer-events-none"></div>
      </section>

      <SectionLogo />
    </main>
  );
}