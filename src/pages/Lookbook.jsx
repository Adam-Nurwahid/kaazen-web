import React from 'react';

// 1. IMPORT GAMBAR PRIBADIMU DI SINI
// Pastikan nama file dan ekstensinya (.jpg/.png) sesuai dengan yang ada di folder src/assets
import foto1 from '../assets/koko-1.png'; // Ganti dengan nama file aslimu
import foto2 from '../assets/koko-2.jpg';
import foto3 from '../assets/koko-3.jpg';
import foto4 from '../assets/koko-4.jpg';

const Lookbook = () => {
  const lookbookImages = [
    {
      id: 1,
      src: foto1, // Menggunakan gambar yang di-import
      alt: 'Koko Kaazen Look 1',
      span: 'md:col-span-2 md:row-span-2', // Kotak besar
      position: 'object-top', // Fokus ke bagian atas gambar (kepala/dada model)
      delay: '0.2s'
    },
    {
      id: 2,
      src: foto2,
      alt: 'Koko Kaazen Look 2',
      span: 'col-span-1 row-span-1', // Kotak kecil standar
      position: 'object-center', // Fokus pas di tengah gambar
      delay: '0.4s'
    },
    {
      id: 3,
      src: foto3,
      alt: 'Koko Kaazen Look 3',
      span: 'col-span-1 row-span-1',
      position: 'object-center',
      delay: '0.6s'
    },
    {
      id: 4,
      src: foto4,
      alt: 'Koko Kaazen Look 4',
      span: 'md:col-span-3 row-span-1', // Kotak memanjang (Landscape)
      position: 'object-top md:object-center', // Di HP fokus atas, di Laptop fokus tengah
      delay: '0.8s'
    },
  ];

  return (
    <section className="bg-white min-h-screen pt-32 pb-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between border-b border-black pb-8">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter text-black">
              <span className="inline-block animate-fade-in-up" style={{ animationDelay: '0.1s' }}>Volume</span>{' '}
              <span className="inline-block animate-fade-in-up" style={{ animationDelay: '0.3s' }}>01.</span>
            </h1>
            <p className="mt-4 text-slate-500 uppercase tracking-widest text-xs font-semibold animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
              The Essential Modesty
            </p>
          </div>
          <div className="mt-6 md:mt-0 animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
            <p className="text-sm font-medium text-black">Musim Semi / Panas 2026</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 auto-rows-[300px] md:auto-rows-[400px]">
          {lookbookImages.map((img) => (
            <div 
              key={img.id} 
              // Tambahkan class group di sini agar hover mendeteksi wadahnya
              className={`relative overflow-hidden group bg-slate-100 ${img.span} animate-fade-in-up cursor-pointer`}
              style={{ animationDelay: img.delay }}
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                // PERBAIKAN ANIMASI & POSISI:
                // Menggunakan transition-all, grayscale, dan group-hover:grayscale-0
                // serta mengambil property img.position agar fokus gambarnya pas
                className={`w-full h-full object-cover ${img.position} transition-all duration-700 ease-in-out group-hover:scale-105 grayscale group-hover:grayscale-0`}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500"></div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Lookbook;