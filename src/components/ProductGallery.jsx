import React from 'react';
// Jika kamu sudah punya gambar lokal (foto1, foto2), gunakan import seperti di Lookbook
// Di sini saya pakai URL dummy sebagai placeholder
import foto1 from '../assets/kokoh-1.jpg'; // Ganti dengan nama file aslimu
import foto2 from '../assets/kokoh-2.jpg';
import foto3 from '../assets/kokoh-3.jpg';


const products = [
  {
    id: 1,
    name: 'KURTA ONYX',
    price: 'IDR 150.000',
    image: foto1,
  },
  {
    id: 2,
    name: 'ESSENTIAL WHITE',
    price: 'IDR 150.000',
    image: foto2,
  },    
  {
    id: 3,
    name: 'SAGE SIGNATURE',
    price: 'IDR 150.000',
    image: foto3,
  }
];

const ProductGallery = () => {
  return (
    <section id="koleksi" className="bg-white py-24 md:py-32 border-t border-black">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Seksi */}
        <div className="flex justify-between items-end mb-16 border-b border-black pb-6">
          <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tighter text-black">
            The Collection
          </h2>
          <a href="/lookbook" className="hidden md:inline-block text-xs font-bold uppercase tracking-widest text-black hover:text-slate-500 transition-colors">
            View Lookbook &rarr;
          </a>
        </div>

        {/* Grid Produk Minimalis */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {products.map((product, index) => (
            <div 
              key={product.id} 
              className="group cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${0.2 + (index * 0.2)}s` }}
            >
              {/* Wadah Gambar dengan Efek Editorial */}
              <div className="relative aspect-[3/4] overflow-hidden bg-slate-100 mb-6">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-in-out"
                />
              </div>

              {/* Teks Produk (Hitam Putih Bersih) */}
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-bold uppercase tracking-widest text-black">
                  {product.name}
                </h3>
                <p className="text-sm font-medium text-slate-500">
                  {product.price}
                </p>
              </div>
              <div className="mt-3 overflow-hidden">
                 <span className="inline-block text-xs font-bold uppercase tracking-widest text-black border-b border-black pb-1 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                   Discover
                 </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProductGallery;