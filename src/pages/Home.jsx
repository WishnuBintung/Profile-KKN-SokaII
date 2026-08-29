import siteData from '../data/siteData.json';
import bgHero from '../assets/bg-hero.JPG';

export default function Home() {
  const { identitas } = siteData;

  return (
    <section 
      className="relative w-full h-screen flex flex-col justify-start items-center overflow-hidden bg-light pt-32 md:pt-40 bg-no-repeat bg-cover bg-[position:center_30%] md:bg-cover md:bg-[position:center_20%]"
      style={{
        backgroundImage: `url(${bgHero})`,
      }}
    >
      {/* Layer 1: Efek Blur Khusus Mobile (Aktif di layar kecil, mati di md:) */}
      {/* Nilai backdrop-blur-[3px] digunakan untuk blur yang halus/tipis */}
      <div className="absolute inset-0 backdrop-blur-[3px] bg-white/10 md:backdrop-blur-none md:bg-transparent z-0 transition-all duration-300"></div>

      {/* Layer 2: Gradasi Atas (Menutupi 60vh di mobile, 70vh di desktop) */}
      <div className="absolute top-0 left-0 w-full h-[60vh] md:h-[70vh] bg-gradient-to-b from-light via-light/80 to-transparent z-0"></div>

      {/* Layer 3: Container Teks Murni */}
      <div className="relative z-10 max-w-4xl w-full mx-6 px-4 md:px-10 text-center">
        
        <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl font-extrabold text-primary mb-3 md:mb-4 tracking-tight drop-shadow-sm uppercase">
          {identitas.namaKelompok}
        </h1>
        
        <p className="font-sans text-base sm:text-lg md:text-xl font-medium text-primary/90 max-w-2xl mx-auto leading-relaxed">
          {identitas.deskripsiSingkat}
        </p>
      </div>
    </section>
  );
}