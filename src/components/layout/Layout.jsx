import Navbar from './Navbar';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-surface font-sans">
      <Navbar />
      {/* Tag main ini adalah tempat di mana konten halaman akan disuntikkan */}
      <main className="flex-grow">
        {children}
      </main>
      {/* Ruang untuk Footer nantinya */}
      <footer className="bg-primary text-light text-center py-6 mt-auto">
        <p className="text-sm opacity-80">
          &copy; 2026 KKN Dharma Giri. Universitas Terkait.
        </p>
      </footer>
    </div>
  );
}