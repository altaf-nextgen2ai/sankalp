import React from "react";

const AboutSection = () => {
  return (
    <section className="py-24 bg-[#FCFBF7] border-b border-stone-200/40 relative overflow-hidden">
      {/* Subtle spiritual layout overlay elements (No cheap absolute raw icons) */}
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-gradient-to-l from-amber-100/20 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-20">
          {/* 🖼️ LEFT COLUMN: UNIQUE ASYMMETRICAL FLOATING FRAME */}
          <div className="w-full lg:w-1/2 relative group">
            {/* Design Element - Background Offset Premium Frame Shape */}
            <div className="absolute inset-4 border border-amber-800/20 rounded-[2.5rem] translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500 ease-out pointer-events-none" />

            {/* Core Image Wrapper with Mask */}
            <div className="w-full h-[480px] sm:h-[550px] rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.06)] bg-stone-100 border border-stone-200/30 relative z-10 transition-transform duration-500 group-hover:scale-[1.01]">
              <img
                src="/img/poster6.png"
                alt="संकल्प वैदिक अनुष्ठान पृष्ठभूमि"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-stone-900/20 via-transparent to-transparent opacity-60" />
            </div>

            {/* Floating Mini Experience Counter Card - Left Column Unique Animation */}
            <div className="absolute -bottom-6 -right-4 bg-white/95 backdrop-blur-md border border-stone-200/60 py-4 px-6 rounded-2xl shadow-[0_15px_35px_rgba(180,83,9,0.06)] z-20 animate-[subtleFloat_5s_ease-in-out_infinite]">
              <div className="text-2xl font-serif font-black text-amber-800">
                १६+
              </div>
              <div className="text-[10px] font-bold text-stone-500 uppercase tracking-widest mt-0.5">
                वर्षों की शुद्ध प्रामाणिकता
              </div>
            </div>
          </div>

          {/* 📝 RIGHT COLUMN: ELITE COPYWRITING & STYLED GRID */}
          <div className="w-full lg:w-1/2 space-y-8 text-left">
            <div className="space-y-3">
              <span className="text-[10px] font-bold tracking-[0.25em] text-amber-700/80 uppercase block">
                Our Sacred Legacy
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-medium text-stone-900 tracking-tight leading-tight">
                संकल्प: वैदिक संस्कृति एवं <br />
                <span className="text-amber-800 font-bold relative inline-block">
                  सात्विकता का पावन सेतु
                  <span className="absolute bottom-1 left-0 w-full h-[3px] bg-amber-700/20" />
                </span>
              </h2>
            </div>

            <div className="space-y-6 text-[14px] text-stone-500 leading-relaxed tracking-wide font-medium">
              <p>
                २०१० में स्थापित, संकल्प का एकमात्र परम ध्येय सनातन धर्म की पावन
                परंपराओं को अक्षुण्ण रखना है। हम हर पूजा अनुष्ठान के लिए उच्चतम
                गुणवत्ता, शुद्धता एवं शास्त्रीय मानकों पर खरे उतरने वाले उत्पाद
                सीधे आप तक पहुंचाते हैं।
              </p>
              <p>
                हमारी विशेषज्ञ आचार्यों की टीम की देखरेख में चुनी गई सामग्री,
                प्रामाणिक विग्रह और दुर्लभ धार्मिक ग्रंथ आपकी आध्यात्मिक चेतना
                को जागृत करने में सहायक बनते हैं। हम आपकी हर आध्यात्मिक यात्रा
                में एक विश्वसनीय माध्यम के रूप में समर्पित हैं।
              </p>
            </div>

            {/* Micro Stats Row Elements */}
            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-stone-200/50">
              <div>
                <div className="text-xs font-bold text-stone-900 uppercase tracking-wider">
                  100% सात्विक
                </div>
                <div className="text-[12px] text-stone-400 mt-1">
                  गंगाजल से लेकर धूप तक पूर्ण रूप से परीक्षित शुद्धता।
                </div>
              </div>
              <div>
                <div className="text-xs font-bold text-stone-900 uppercase tracking-wider">
                  विद्वान मार्गदर्शन
                </div>
                <div className="text-[12px] text-stone-400 mt-1">
                  हर सामग्री और विधि शास्त्रीय विधान के सर्वथा अनुकूल।
                </div>
              </div>
            </div>

            {/* Action Buttons Lineage */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="/about"
                className="group relative bg-stone-900 hover:bg-amber-800 text-[#FCFBF7] py-3.5 px-8 text-xs font-bold tracking-widest uppercase rounded-xl transition-all duration-300 flex items-center gap-2 shadow-sm hover:shadow-md"
              >
                <span>हमारे बारे में और जानें</span>
                <svg
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </a>

              <a
                href="/contact"
                className="py-3.5 px-8 text-xs font-bold tracking-widest uppercase text-stone-700 hover:text-stone-900 border border-stone-300 hover:border-stone-900 rounded-xl transition-all duration-300 bg-transparent hover:bg-stone-50"
              >
                संपर्क सूत्र
              </a>
            </div>
          </div>
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes subtleFloat {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-6px) translateX(-2px); }
        }
      `,
        }}
      />
    </section>
  );
};

export default AboutSection;
