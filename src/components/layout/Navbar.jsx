import { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo.png'; 

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    // 1. OUTER WRAPPER: items-end memaksa elemen ke kanan pada mobile. md:items-center menahannya di tengah pada desktop.
    <nav className="fixed top-0 left-0 w-full z-50 flex flex-col items-end md:items-center pt-4 md:pt-8 px-4 md:px-0 transition-all duration-300">
      
      {/* 2. FLOATING CONTAINER: Dibuat sempit dengan px-4 py-2 dan gap-3 khusus mobile */}
      <div className="flex items-center gap-3 md:gap-8 px-4 py-2 md:px-10 md:py-3 bg-light/90 backdrop-blur-md border border-primary/10 shadow-lg rounded-full transition-all">
        
        {/* LOGO: Diperkecil menjadi h-6 di mobile agar proporsional dengan kapsul sempit, kembali h-8 di desktop */}
        <Link to="/" className="flex-shrink-0 transition-transform hover:scale-105 z-50">
          <img src={logo} alt="Logo Dharma Giri" className="h-6 md:h-8 w-auto drop-shadow-sm" />
        </Link>
        
        {/* TOMBOL HAMBURGER (HANYA MOBILE) */}
        <button 
          className="md:hidden text-primary p-1 focus:outline-none z-50" 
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

        {/* MENU ITEM - DESKTOP */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="font-sans text-primary hover:text-secondary transition-colors font-bold tracking-wide text-sm uppercase">Beranda</Link>
          <Link to="/anggota" className="font-sans text-primary hover:text-secondary transition-colors font-bold tracking-wide text-sm uppercase">Anggota</Link>
          <Link to="/program" className="font-sans text-primary hover:text-secondary transition-colors font-bold tracking-wide text-sm uppercase">Program Kerja</Link>
          <Link to="/galeri" className="font-sans text-primary hover:text-secondary transition-colors font-bold tracking-wide text-sm uppercase">Galeri</Link>
        </div>
      </div>

      {/* 3. MENU DROPDOWN - MOBILE: Menempel di kanan (right-4) dengan lebar terbatas (w-48) */}
      {isOpen && (
        <div className="md:hidden absolute top-16 right-4 w-48 bg-light/95 backdrop-blur-lg border border-primary/10 shadow-xl rounded-2xl p-4 flex flex-col gap-3 animate-fade-in mt-2">
          <Link to="/" onClick={() => setIsOpen(false)} className="font-sans text-primary hover:text-secondary transition-colors font-bold tracking-wide text-sm uppercase text-right py-2 border-b border-primary/5">Beranda</Link>
          <Link to="/anggota" onClick={() => setIsOpen(false)} className="font-sans text-primary hover:text-secondary transition-colors font-bold tracking-wide text-sm uppercase text-right py-2 border-b border-primary/5">Anggota</Link>
          <Link to="/program" onClick={() => setIsOpen(false)} className="font-sans text-primary hover:text-secondary transition-colors font-bold tracking-wide text-sm uppercase text-right py-2 border-b border-primary/5">Program Kerja</Link>
          <Link to="/galeri" onClick={() => setIsOpen(false)} className="font-sans text-primary hover:text-secondary transition-colors font-bold tracking-wide text-sm uppercase text-right py-2">Galeri</Link>
        </div>
      )}

    </nav>
  );
}