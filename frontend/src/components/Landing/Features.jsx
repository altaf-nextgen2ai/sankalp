import React from 'react';

const Features = () => {
  const features = [
    {
      title: "शुद्ध सामग्री",
      description: "हमारे सभी पूजा सामग्री शुद्ध, प्रामाणिक और वैदिक रीती से परीक्षित हैं।",
      icon: "🪔"
    },
    {
      title: "पंडित जी की सलाह",
      description: "पूजा विधि और मुहूर्त के लिए विशेषज्ञ पंडित जी से सीधा मार्गदर्शन।",
      icon: "🙏"
    },
    {
      title: "सुरक्षित भुगतान",
      description: "सभी अत्याधुनिक एवं 100% सुरक्षित भुगतान विकल्प उपलब्ध हैं।",
      icon: "🔒"
    },
    {
      title: "घर पर डिलीवरी",
      description: "सुरक्षित पैकेजिंग के साथ सभी सामग्री आपके द्वार तक पहुंचाई जाती है।",
      icon: "🏠"
    }
  ];

  return (
    <section className="py-24 bg-[#FCFBF7] border-b border-stone-200/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header - Classy & Spaced */}
        <div className="text-center mb-16">
          <span className="text-[10px] font-bold tracking-[0.25em] text-amber-700/80 uppercase block mb-3">
            Our Core Values
          </span>
          <h2 className="text-3xl font-serif font-medium text-stone-900 tracking-tight relative inline-block">
            हमें क्यों चुनें
            <span className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-12 h-[2px] bg-amber-700/60 rounded-full" />
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="group relative bg-[#FAF9F5] p-8 rounded-2xl border border-stone-200/50 transition-all duration-300 hover:bg-white hover:shadow-[0_15px_40px_rgba(180,83,9,0.04)] hover:-translate-y-1"
            >
              {/* Subtle top indicator on hover */}
              <div className="absolute top-0 left-8 right-8 h-[2px] bg-amber-700 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full" />

              {/* Minimalist Soft Icon Frame */}
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-amber-50/70 border border-amber-100/50 text-2xl mb-6 transition-transform duration-300 group-hover:scale-105">
                {feature.icon}
              </div>

              {/* Typography Structure */}
              <h3 className="text-lg font-serif font-semibold text-stone-900 mb-3 tracking-wide">
                {feature.title}
              </h3>
              <p className="text-[13px] text-stone-500 leading-relaxed tracking-wide font-normal">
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