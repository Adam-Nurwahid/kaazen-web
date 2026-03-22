import React from 'react';

const Contact = () => {
  return (
    <section className="bg-white min-h-screen pt-32 pb-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Contact */}
        <div className="mb-16 md:mb-24 border-b border-black pb-8">
          <h1 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter text-black">
            <span className="inline-block animate-fade-in-up" style={{ animationDelay: '0.1s' }}>Let's</span>{' '}
            <span className="inline-block animate-fade-in-up" style={{ animationDelay: '0.3s' }}>Talk.</span>
          </h1>
          <p className="mt-4 text-slate-500 uppercase tracking-widest text-xs font-semibold animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            Hubungi Tim Kaazen
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Kolom Kiri: Informasi Kontak */}
          <div className="space-y-12 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-black mb-4">Studio & Office</h3>
              <p className="text-slate-600 leading-relaxed">
                Depok, Jawa Barat<br />
                Indonesia, 16424
              </p>
            </div>
            
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-black mb-4">Inquiries</h3>
              <p className="text-slate-600 leading-relaxed">
                <a href="mailto:hello@kaazen.id" className="hover:text-black transition-colors border-b border-transparent hover:border-black pb-1">hello@kaazen.id</a><br />
                <a href="https://wa.me/6281234567890" target="_blank" rel="noreferrer" className="hover:text-black transition-colors border-b border-transparent hover:border-black pb-1">+62 812 3456 7890 (WhatsApp)</a>
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-black mb-4">Jam Operasional</h3>
              <p className="text-slate-600 leading-relaxed">
                Senin - Jumat: 09.00 - 17.00 WIB<br />
                Sabtu - Minggu: Tutup
              </p>
            </div>
          </div>

          {/* Kolom Kanan: Minimalist Form */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
            <form className="space-y-10">
              
              {/* Input Nama */}
              <div className="relative">
                <input 
                  type="text" 
                  id="name" 
                  className="block w-full px-0 py-3 text-black bg-transparent border-0 border-b-2 border-slate-200 appearance-none focus:outline-none focus:ring-0 focus:border-black transition-colors peer" 
                  placeholder=" "
                  required 
                />
                <label 
                  htmlFor="name" 
                  className="absolute text-sm text-slate-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-black peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 uppercase tracking-wider font-semibold"
                >
                  Nama Lengkap
                </label>
              </div>

              {/* Input Email */}
              <div className="relative">
                <input 
                  type="email" 
                  id="email" 
                  className="block w-full px-0 py-3 text-black bg-transparent border-0 border-b-2 border-slate-200 appearance-none focus:outline-none focus:ring-0 focus:border-black transition-colors peer" 
                  placeholder=" "
                  required 
                />
                <label 
                  htmlFor="email" 
                  className="absolute text-sm text-slate-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-black peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 uppercase tracking-wider font-semibold"
                >
                  Alamat Email
                </label>
              </div>

              {/* Input Pesan */}
              <div className="relative">
                <textarea 
                  id="message" 
                  rows="4" 
                  className="block w-full px-0 py-3 text-black bg-transparent border-0 border-b-2 border-slate-200 appearance-none focus:outline-none focus:ring-0 focus:border-black transition-colors peer resize-none" 
                  placeholder=" "
                  required 
                ></textarea>
                <label 
                  htmlFor="message" 
                  className="absolute text-sm text-slate-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-black peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 uppercase tracking-wider font-semibold"
                >
                  Pesan Anda
                </label>
              </div>

              {/* Tombol Submit */}
              <button 
                type="submit" 
                className="w-full bg-black text-white px-8 py-4 uppercase tracking-widest text-xs font-bold hover:bg-slate-800 transition-colors shadow-lg"
              >
                Kirim Pesan
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;