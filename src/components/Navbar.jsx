import React from 'react';
import { Link } from 'react-router-dom'; // Tambahkan import ini di paling atas

const Navbar = () => {
  const logoText = "KAAZEN."; 
  const navItemClass = "text-xs md:text-sm font-semibold uppercase tracking-widest text-black hover:text-emerald-800 transition";

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50 border-b border-slate-100 animate-fade-in-down">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center">
        
        <div className="w-1/3 flex justify-start space-x-6">
          {/* Ganti <a> menjadi <Link> dan href menjadi to */}
          <Link to="/" className={navItemClass}>BERANDA</Link>
          <Link to="/lookbook" className={navItemClass}>LOOKBOOK</Link>
        </div>

        <div className="w-1/3 flex justify-center items-center">
          <Link to="/">
            <span className="text-xl md:text-2xl font-bold tracking-tighter text-black uppercase cursor-pointer">
              {logoText}
            </span>
          </Link>
        </div>

        <div className="w-1/3 flex justify-end space-x-6">
          <Link to="/tentang" className={navItemClass}>TENTANG</Link>
          <Link to="/kontak" className={navItemClass}>KONTAK</Link>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;