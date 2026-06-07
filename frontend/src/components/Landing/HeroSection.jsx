import React from 'react';

const HeroSection = () => {
  return (
    <section className="relative min-h-[85vh] flex items-center bg-[#FCFBF7] overflow-hidden py-20 border-b border-stone-200/30">
      
      {/* 🔮 UNIQUE ANIMATION 1: Ambient Spiritual Glow (No cheap circles) */}
      <div className="absolute top-1/4 left-[-10%] w-[500px] h-[500px] bg-gradient-to-tr from-amber-100/40 to-transparent rounded-full blur-[120px] pointer-events-none animate-[pulse_8s_ease-in-out_infinite]" />
      <div className="absolute bottom-1/4 right-[-5%] w-[400px] h-[400px] bg-gradient-to-br from-orange-100/30 to-transparent rounded-full blur-[100px] pointer-events-none animate-[pulse_6s_ease-in-out_infinite_1s]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* 📝 LEFT COLUMN: Sophisticated Typography with Staggered Entrance */}
          <div className="w-full lg:w-1/2 space-y-8 text-left animate-[fadeInLeft_1s_ease-out]">
            
            {/* Tagline micro-capsule */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-50 border border-amber-200/40 rounded-full">
              <span className="w-1.5 h-1.5 bg-amber-700 rounded-full animate-ping" />
              <span className="text-[10px] font-bold tracking-[0.25em] text-amber-800 uppercase">
                An Authentic Spiritual Experience
              </span>
            </div>

            {/* Main Title with fine serif look */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black text-stone-900 tracking-tight leading-[1.15]">
                आपकी आध्यात्मिक यात्रा का <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-800 via-amber-700 to-orange-800 relative">
                  विश्वसनीय साथी
                </span>
              </h1>
              <p className="text-stone-500 font-medium tracking-wide text-base sm:text-lg max-w-xl leading-relaxed">
                संकल्प पोर्टल के माध्यम से अपने घर लाएं 100% शुद्ध एवं वैदिक रीति से परीक्षित पूजा सामग्री, हस्तशिल्प मूर्तियां और दुर्लभ धार्मिक पुस्तकें।
              </p>
            </div>

            {/* UNIQUE ANIMATION 2: Luxury Call-To-Action Buttons with Shimmer Trigger */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button className="group relative bg-amber-800 text-white font-semibold text-xs tracking-widest uppercase py-4 px-8 rounded-xl shadow-[0_10px_30px_rgba(180,83,9,0.15)] hover:bg-amber-950 hover:shadow-[0_15px_35px_rgba(180,83,9,0.25)] transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 overflow-hidden">
                {/* Shimmer line layer */}
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                <div className="flex items-center gap-2">
                  <span>सामग्री देखें</span>
                  <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </button>

              <button className="group bg-transparent border border-stone-300 hover:border-stone-900 text-stone-800 font-semibold text-xs tracking-widest uppercase py-4 px-8 rounded-xl transition-all duration-300 hover:bg-stone-50">
                <div className="flex items-center gap-2">
                  <span>पंडित जी से पूछें</span>
                </div>
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Cinematic Framing with Rotation-Aura Animation */}
          <div className="w-full lg:w-1/2 flex justify-center">
            <div className="relative w-full max-w-[480px] aspect-[4/5] sm:aspect-square lg:aspect-[4/5] group">
              
              {/* 🔄 UNIQUE ANIMATION 3: Rotating Geometric Spiritual Frame in BG */}
              <div className="absolute inset-0 border border-amber-800/10 rounded-[2.5rem] transform rotate-3 scale-102 group-hover:rotate-6 transition-transform duration-500 ease-out pointer-events-none" />
              <div className="absolute inset-0 border border-stone-200 rounded-[2.5rem] transform -rotate-3 scale-98 group-hover:-rotate-1 transition-transform duration-500 ease-out pointer-events-none" />
              
              {/* Image Frame Wrapper */}
              <div className="w-full h-full rounded-[2rem] overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.08)] bg-stone-100 relative z-10 transition-transform duration-500 group-hover:scale-[1.01]">
                <img 
                  src="/img/poster3.png" 
                  alt="Premium पूजा सामग्री" 
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Elegant overlay shade */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 via-transparent to-transparent opacity-80" />
              </div>

              {/* Floating micro elite card */}
              <div className="absolute bottom-6 -left-6 bg-white/95 backdrop-blur-md border border-stone-200/50 p-4 rounded-2xl shadow-[0_15px_30px_rgba(0,0,0,0.05)] z-20 flex items-center gap-3 animate-[float_4s_ease-in-out_infinite]">
                <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-xl">
                  🕉️
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800">Sourced Directly</div>
                  <div className="text-xs font-bold text-stone-900">100% सात्विक प्रामाणिकता</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Tailwind Specific Micro Keyframe Injector */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeInLeft {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}} />
    </section>
  );
};

export default HeroSection;