import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Komponen halaman
import Hero from './components/Hero';
import Features from './components/Features';
import ProductGallery from './components/ProductGallery';
import About from './pages/About';
import Lookbook from './pages/Lookbook';
import Contact from './pages/Contact'; // <-- 1. Import Contact

const Home = () => (
  <main>
    <Hero />
    <Features />
    <ProductGallery />
  </main>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-black selection:text-white">
        <Navbar />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tentang" element={<About />} />
          <Route path="/lookbook" element={<Lookbook />} />
          <Route path="/kontak" element={<Contact />} /> {/* <-- 2. Tambahkan Rute Kontak */}
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;