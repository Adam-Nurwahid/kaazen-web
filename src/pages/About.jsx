import React from 'react';

const About = () => {
  return (
    <section className="bg-white min-h-screen pt-40 pb-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        
        {/* Judul Halaman */}
        <h1 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter text-black mb-12">
          <span className="inline-block animate-fade-in-up" style={{ animationDelay: '0.1s' }}>The</span>{' '}
          <span className="inline-block animate-fade-in-up" style={{ animationDelay: '0.3s' }}>Ethos</span>
        </h1>

        {/* Paragraf Cerita Brand */}
        <div className="space-y-8 text-lg md:text-xl text-slate-800 leading-relaxed text-justify md:text-center animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          <p>
            Kaazen lahir dari gagasan sederhana: pakaian ibadah tidak seharusnya mengorbankan estetika dan kenyamanan. Kami percaya bahwa kesederhanaan adalah bentuk tertinggi dari keanggunan.
          </p>
          <p>
            Setiap helai kain dipilih dengan cermat, dirancang dengan potongan minimalis, dan dijahit dengan presisi. Kami menolak desain yang berlebihan, berfokus pada apa yang benar-benar esensial.
          </p>
        </div>

        {/* Info Lokasi Minimalis */}
        <div className="mt-20 pt-10 border-t border-slate-200 animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-black">
            Designed & Crafted in Depok, West Java
          </p>
        </div>

      </div>
    </section>
  );
};

export default About;