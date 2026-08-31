import Layout from './components/layout/Layout';
import Home from './pages/Home';

export default function App() {
  return (
    /* 
      INSTRUKSI ARSITEKTUR: 
      App.jsx kini murni berfungsi sebagai titik masuk (entry point) tingkat atas.
      Layout.jsx bertugas membungkus aplikasi (untuk Navbar dan Footer global).
      Home.jsx merender seluruh tumpukan section.
      Sistem react-router-dom dihapus untuk mengoptimalkan performa SPA.
    */
    <Layout>
      <Home />
    </Layout>
  );
}