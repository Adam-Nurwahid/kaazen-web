import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <>
      <footer className="bg-white pt-20 border-t border-black overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Grid Informasi Atas */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="md:col-span-2">
              <p className="text-sm font-bold uppercase tracking-widest text-black mb-4">Kaazen Koko</p>
              <p className="text-slate-500 text-sm max-w-sm leading-relaxed">
                Mendefinisikan ulang pakaian ibadah pria dengan pendekatan desain esensial. Berbasis di Depok, Jawa Barat.
              </p>
            </div>
            
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-black mb-4">Sitemap</p>
              <ul className="space-y-3 text-sm font-medium text-slate-500">
                <li><Link to="/" className="hover:text-black transition">Beranda</Link></li>
                <li><Link to="/lookbook" className="hover:text-black transition">Lookbook</Link></li>
                <li><Link to="/tentang" className="hover:text-black transition">Tentang Kami</Link></li>
                <li><Link to="/kontak" className="hover:text-black transition">Kontak</Link></li>
              </ul>
            </div>

            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-black mb-4">Social</p>
              <ul className="space-y-3 text-sm font-medium text-slate-500">
                <li><a href="#" className="hover:text-black transition">Instagram</a></li>
                <li><a href="#" className="hover:text-black transition">Twitter / X</a></li>
                <li><a href="#" className="hover:text-black transition">Tiktok</a></li>
              </ul>
            </div>
          </div>

          {/* Copyight line */}
          <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-black pb-8">
            <p>&copy; {new Date().getFullYear()} Kaazen</p>
            <p>All Rights Reserved</p>
          </div>
        </div>

        {/* Tipografi Raksasa di Bawah */}
        <div className="w-full border-t border-black pt-2 pb-0 flex justify-center bg-black text-white selection:bg-white selection:text-black">
            <h1 className="text-[18vw] font-bold tracking-tighter leading-none m-0 p-0 text-center">
              KAAZEN.
            </h1>
        </div>
      </footer>

      {/* Floating Button Monokrom (Hitam) */}
      <a 
        href="https://wa.me/6281234567890" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-black text-white p-4 rounded-full shadow-2xl hover:bg-slate-800 transition-all duration-300 z-50 hover:scale-110 flex items-center justify-center group"
        aria-label="Chat via WhatsApp"
      >
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.418-.099.824z"/></svg>
      </a>
    </>
  );
};

export default Footer;