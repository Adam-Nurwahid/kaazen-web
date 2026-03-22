import React from 'react';

const features = [
  {
    num: '01',
    title: 'Premium Fabric',
    description: 'Material katun pilihan yang breathable dan menyesuaikan suhu tubuh, memberikan kenyamanan mutlak seharian.',
  },
  {
    num: '02',
    title: 'Refined Tailoring',
    description: 'Dikerjakan dengan ketelitian tingkat tinggi. Jahitan presisi untuk memastikan struktur pakaian yang kokoh dan rapi.',
  },
  {
    num: '03',
    title: 'Timeless Cut',
    description: 'Siluet minimalis yang tidak terikat waktu. Dirancang untuk relevansi gaya yang melampaui tren musiman.',
  },
];

const Features = () => {
  return (
    <section id="keunggulan" className="bg-white py-24 md:py-32 border-t border-black">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Grid dengan pembatas garis hitam */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-0 md:divide-x md:divide-black">
          {features.map((feature, index) => (
            <div 
              key={index} 
              // Padding dinamis agar sisi luar tidak menjauh dari batas layar
              className={`flex flex-col animate-fade-in-up md:px-12 ${index === 0 ? 'md:pl-0' : ''} ${index === 2 ? 'md:pr-0' : ''}`}
              style={{ animationDelay: `${0.2 + (index * 0.2)}s` }}
            >
              {/* Tipografi Angka Besar */}
              <span className="text-6xl font-extrabold text-transparent mb-6" style={{ WebkitTextStroke: '1px black' }}>
                {feature.num}
              </span>
              <h3 className="text-lg font-bold uppercase tracking-widest text-black mb-4">
                {feature.title}
              </h3>
              <p className="text-slate-500 leading-relaxed text-sm md:text-base">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;