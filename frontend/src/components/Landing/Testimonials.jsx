import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "श्रीमती सरिता शर्मा",
      role: "नियमित ग्राहक",
      image: "/img/img1.jpg",
      quote: "मैं पिछले दो सालों से संकल्प पोर्टल से पूजा सामग्री खरीद रही हूं। उत्पादों की शुद्धता, सात्विक पैकेजिंग और सेवा सच में अद्वितीय है!"
    },
    {
      id: 2,
      name: "पंडित रमेश त्रिवेदी",
      role: "आचार्य / पुरोहित",
      image: "/img/img2.jpg",
      quote: "इस पोर्टल की सामग्री पूरी तरह से शुद्ध और शास्त्रीय विधान के अनुकूल है। मैं अपने सभी यजमानों को यहीं से अनुष्ठान सामग्री लेने की सलाह देता हूं।"
    },
    {
      id: 3,
      name: "श्री अनिल गुप्ता",
      role: "मंदिर प्रबंधक",
      image: "/img/img3.jpg",
      quote: "हमारे भव्य मंदिर के दैनिक और विशेष उत्सवों की सभी पूजा सामग्री हम यहीं से लेते हैं। उत्कृष्ट प्रामाणिकता और समय पर वितरण प्रशंसनीय है।"
    }
  ];

  return (
    <section className="py-24 bg-[#FCFBF7] border-b border-stone-200/40 relative overflow-hidden">
      
      {/* Absolute micro background mesh accent */}
      <div className="absolute inset-0 opacity-[0.01] bg-[radial-gradient(#b45309_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-[10px] font-bold tracking-[0.25em] text-amber-700/80 uppercase block mb-3">
            Pure Devotee Feedback
          </span>
          <h2 className="text-3xl font-serif font-black text-stone-900 tracking-tight relative inline-block">
            हमारे ग्राहकों के पावन अनुभव
            <span className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-12 h-[2px] bg-amber-700/60 rounded-full" />
          </h2>
        </div>

        {/* ⚡ UNIQUE ANIMATION: Staggered Isometric Tilt Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 xl:gap-10">
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.id} 
              className="group relative bg-[#FAF9F5] p-8 sm:p-10 rounded-2xl border border-stone-200/50 transition-all duration-500 ease-out hover:bg-white hover:shadow-[0_25px_60px_rgba(44,42,38,0.06)] hover:rotate-[0.5deg] hover:scale-[1.01] flex flex-col justify-between"
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              
              {/* Luxury Quote Icon Placeholder Overlay */}
              <div className="absolute top-6 right-8 text-stone-200/60 font-serif text-7xl select-none pointer-events-none group-hover:text-amber-100/40 transition-colors duration-500">
                “
              </div>

              {/* Review Body */}
              <div className="relative z-10">
                {/* Micro Star Layer */}
                <div className="flex gap-1 mb-6 text-amber-600/80">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-3.5 w-3.5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Main Quote Paragraph */}
                <p className="text-[14px] text-stone-600 font-medium leading-relaxed tracking-wide mb-8 italic">
                  "{testimonial.quote}"
                </p>
              </div>

              {/* User Bio Divider Block */}
              <div className="flex items-center pt-6 border-t border-stone-200/40 mt-auto">
                {/* Premium Offset Avatar Frame */}
                <div className="relative w-12 h-12 rounded-xl bg-stone-100 border border-stone-200 overflow-hidden mr-4 p-[1.5px] transition-transform duration-500 group-hover:scale-105">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-full h-full object-cover rounded-lg filter grayscale-[30%] group-hover:grayscale-0 transition-all duration-300"
                  />
                </div>
                
                {/* Identity Text */}
                <div>
                  <h3 className="font-serif font-bold text-[15px] text-stone-900 group-hover:text-amber-800 transition-colors duration-300">
                    {testimonial.name}
                  </h3>
                  <p className="text-[11px] text-stone-400 font-bold tracking-widest uppercase mt-0.5">
                    {testimonial.role}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;