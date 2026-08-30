import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import logo from '../../assets/logo.png'; 

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('beranda');

  // STRUKTUR DATA: 'path' diubah menjadi 'id' untuk mengunci section yang dituju
  const navItems = [
    { name: 'Beranda', id: 'beranda' },
    { name: 'Logo', id: 'logo' },
    { name: 'Anggota', id: 'anggota' },
    { name: 'Program Kerja', id: 'program' },
    { name: 'Galeri', id: 'galeri' },
  ];

  // MESIN SCROLL SPY: Mendeteksi elemen mana yang sedang memakan area layar
  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => item.id);
      let current = 'beranda';

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Logika pemicu: Jika bagian atas elemen telah melewati setengah tinggi layar ke atas
          if (rect.top <= window.innerHeight / 2.5) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    // Pembersihan memori saat komponen dilepas
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // FUNGSI GULIR HALUS (SMOOTH SCROLL): Menggantikan Link bawaan react-router
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      // REVISI MUTLAK: Penambahan block: 'start' memaksa layar untuk pas 100% di section yang dituju
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsOpen(false);
    }
  };

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 w-full z-50 flex flex-col items-end md:items-center pt-4 md:pt-8 px-4 md:px-0"
    >
      
      <div className="flex items-center gap-3 md:gap-2 px-4 py-2 md:px-4 md:py-2 bg-light/90 backdrop-blur-md border border-primary/10 shadow-lg rounded-full transition-all">
        
        {/* Tombol Logo Kembali ke Atas */}
        <button onClick={() => scrollToSection('beranda')} className="flex-shrink-0 transition-transform hover:scale-105 z-50 md:mr-4 focus:outline-none">
          <img src={logo} alt="Logo Dharma Giri" className="h-6 md:h-8 w-auto drop-shadow-sm ml-2 md:ml-4" />
        </button>
        
        <button 
          className="md:hidden text-primary p-1 focus:outline-none z-50 transition-transform duration-200 active:scale-90" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            
            return (
              <button 
                key={item.id} 
                onClick={() => scrollToSection(item.id)}
                className={`relative flex items-center justify-center px-4 py-2 font-sans font-bold tracking-wide text-sm uppercase transition-colors rounded-full focus:outline-none ${
                  isActive ? 'text-primary' : 'text-primary hover:text-secondary'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="desktop-active-pill"
                    className="absolute inset-0 bg-primary/15 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{item.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div 
        className={`md:hidden absolute top-[4.5rem] right-4 w-52 bg-light/95 backdrop-blur-xl border border-primary/10 shadow-2xl rounded-2xl p-2 flex flex-col gap-1 transition-all duration-300 ease-out origin-top-right ${
          isOpen ? 'scale-100 opacity-100 visible' : 'scale-95 opacity-0 invisible'
        }`}
      >
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          
          return (
            <button 
              key={item.id}
              onClick={() => scrollToSection(item.id)} 
              className={`font-sans font-bold tracking-wide text-sm uppercase text-left px-4 py-3 rounded-xl transition-all focus:outline-none ${
                isActive ? 'bg-primary/15 text-primary' : 'text-primary hover:bg-primary/5 hover:text-secondary'
              }`}
            >
              {item.name}
            </button>
          );
        })}
      </div>

    </motion.nav>
  );
}