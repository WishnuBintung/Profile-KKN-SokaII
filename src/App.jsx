import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Anggota from './pages/Anggota';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/anggota" element={<Anggota />} />
          {/* Rute Program dan Galeri akan kita tambahkan setelah halamannya dibuat */}
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;