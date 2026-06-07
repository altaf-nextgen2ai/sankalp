import React, { useState } from 'react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Subscribing email:', email);
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section className="py-24 bg-[#FCFBF7] border-b border-stone-200/40 relative overflow-hidden">
      
      {/* 🔮 UNIQUE BACKGROUND LAYER: Super-subtle Spiritual Aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-amber-100/30 to-orange-100/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="bg-[#FAF9F5] border border-stone-200/60 rounded-[2.5rem] p-8 sm:p-12 lg:p-16 text-center shadow-[0_20px_50px_rgba(44,42,38,0.03)] relative overflow-hidden group">
          
          {/* Subtle line decoration on top hover */}
          <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-amber-700/60 to-transparent scale-x-75 group-hover:scale-x-100 transition-transform duration-500 rounded-full" />

          {/* Micro Header Capsule */}
          <span className="text-[10px] font-bold tracking-[0.25em] text-amber-700/80 uppercase block mb-4">
            Sacred Community Updates
          </span>

          {/* Headline and Description */}
          <h2 className="text-2xl sm:text-3xl font-serif font-black text-stone-900 tracking-tight mb-4">
            दिव्य संवाद एवं विशेष उत्सव सूचना
          </h2>
          <p className="text-stone-500 text-[14px] max-w-xl mx-auto leading-relaxed tracking-wide font-medium mb-10">
            संकल्प परिवार का हिस्सा बनें। आगामी प्रमुख त्योहारों के मुहूर्त, विशेष पूजा अनुष्ठान विधियों और सात्विक सामग्रियों पर विशेष लाभ प्राप्त करने हेतु अभी जुड़ें।
          </p>
          
          {/* ⚡ FORM LOGIC LAYER */}
          {subscribed ? (
            <div className="bg-white border border-amber-200/40 p-6 rounded-2xl max-w-md mx-auto shadow-[0_10px_30px_rgba(180,83,9,0.03)] animate-[popReveal_0.5s_ease-out]">
              <div className="text-amber-800 text-xl mb-1">✨</div>
              <p className="font-serif font-bold text-stone-900 text-base">सहृदय धन्यवाद!</p>
              <p className="text-xs text-stone-400 font-medium mt-1">आपकी सदस्यता स्वीकार कर ली गई है। शीघ्र ही पावन संदेश साझा किए जाएंगे।</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3 relative z-20">
              
              {/* ⚡ UNIQUE ANIMATION: Input Aura Focus Expansion */}
              <div className="relative flex-grow">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="आपका ईमेल पता"
                  required
                  className="w-full py-3.5 px-5 rounded-xl text-stone-800 bg-white border border-stone-200/80 placeholder-stone-400 text-xs font-semibold tracking-wide focus:outline-none focus:border-amber-700 focus:shadow-[0_0_20px_rgba(180,83,9,0.06)] transition-all duration-300"
                />
              </div>

              {/* High-End Minimal Button */}
              <button 
                type="submit"
                className="bg-stone-900 hover:bg-amber-800 text-[#FCFBF7] text-xs font-bold tracking-widest uppercase py-3.5 px-8 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-sm hover:shadow-md cursor-pointer whitespace-nowrap"
              >
                <span>सदस्यता लें</span>
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </form>
          )}

          {/* Privacy Text Frame */}
          <div className="mt-8 text-[11px] text-stone-400 font-medium max-w-md mx-auto leading-relaxed">
            हम आपकी गोपनीयता का पूर्ण आदर करते हैं। आपका ईमेल हमारे पास सुरक्षित है, कोई स्पैम संदेश नहीं भेजा जाएगा।
          </div>

        </div>
      </div>

      {/* Pop Reveal Keyframe for Success State */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes popReveal {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}} />
    </section>
  );
};

export default Newsletter;