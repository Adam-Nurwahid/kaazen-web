import React from 'react';

const Hero = () => {
  return (
    <section className="bg-white min-h-screen flex flex-col justify-center items-center pt-32 pb-16 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center flex-grow justify-center">
        
        {/* Teks Headline dengan Animasi Bertahap */}
        <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tight text-black max-w-5xl leading-[1.05] selection:bg-black selection:text-white">
          <span className="inline-block animate-fade-in-up" style={{ animationDelay: '0.1s' }}>Quit</span>{' '}
          <span className="inline-block animate-fade-in-up" style={{ animationDelay: '0.3s' }}>Stenght</span>
          <br className="hidden md:inline" />{' '}
          <span className="inline-block animate-fade-in-up" style={{ animationDelay: '0.5s' }}>True</span>{' '}
          <span className="inline-block animate-fade-in-up" style={{ animationDelay: '0.7s' }}>Modesty</span>
        </h1>
        
      </div>

      {/* Tombol Scroll Down (Muncul paling akhir) */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 w-full flex justify-center">
        <button 
          className="flex items-center gap-2 bg-black text-white px-7 py-3 rounded-full text-xs font-semibold uppercase hover:bg-slate-800 transition shadow-lg group animate-fade-in-up"
          style={{ animationDelay: '1.2s' }} /* Delay lebih lama agar muncul setelah teks selesai */
        >
          Scroll Down
          <svg className="w-4 h-4 group-hover:translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default Hero;