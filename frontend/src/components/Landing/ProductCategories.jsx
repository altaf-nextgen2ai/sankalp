import React from 'react';

const ProductCategories = () => {
  const categories = [
    {
      id: 1,
      name: 'Agarbatti',
      image: '/img/img1.jpg',
      description: 'Traditional incense sticks'
    },
    {
      id: 2,
      name: 'Dhoop',
      image: '/img/img2.jpg',
      description: 'Cone-shaped incense'
    },
    {
      id: 6,
      name: 'Pooja Thali Set',
      image: '/img/img8.webp',
      description: 'Traditional brass thali with essentials'
    },
    {
      id: 9,
      name: 'Kumkum & Haldi Pack',
      image: '/img/img7.webp',
      description: 'Essential powders for sacred ceremonies'
    },
    {
      id: 10,
      name: 'Ganga Jal Bottle',
      image: '/img/img4.jpg',
      description: 'Holy water from the Ganges for rituals'
    },
    {
      id: 5,
      name: 'Hawan Samagri',
      image: '/img/img3.jpg',
      description: 'Sacred ritual ingredients'
    }
  ];

  return (
    <section className="py-24 bg-[#FCFBF7] border-b border-stone-200/40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Section */}
        <div className="text-center mb-20 animate-[fadeIn_1.2s_ease-out]">
          <span className="text-[10px] font-bold tracking-[0.25em] text-amber-700/80 uppercase block mb-3">
            Sacred Collections
          </span>
          <h2 className="text-3xl font-serif font-black text-stone-900 tracking-tight mb-4">
            पवित्र अनुभवों हेतु दिव्य सुगंध एवं सामग्री
          </h2>
          <p className="text-stone-500 max-w-2xl mx-auto text-[14px] leading-relaxed tracking-wide font-medium">
            पवित्र अनुभवों के लिए निर्मित प्रीमियम सुगंधों और आवश्यक पूजन वस्तुओं का विशेष संग्रह, जो आपके परिवेश को दिव्यता से भर दे।
          </p>
        </div>
        
        {/* ⚡ UNIQUE ANIMATION GRID: Smooth Stagger Reveal & Inner Mask Effects */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 xl:gap-8">
          {categories.map((category, index) => (
            <div 
              key={category.id} 
              className="group flex flex-col items-center select-none"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Outer circle layout with premium double ring structure */}
              <div className="relative w-36 h-36 sm:w-40 sm:h-40 rounded-full mb-5 p-[3px] bg-stone-200/40 border border-stone-200/30 group-hover:bg-gradient-to-tr group-hover:from-amber-700/40 group-hover:to-orange-500/10 group-hover:shadow-[0_15px_30px_rgba(180,83,9,0.08)] transition-all duration-500 ease-out">
                
                {/* Image Mask Wrapper */}
                <div className="w-full h-full rounded-full overflow-hidden bg-stone-100 relative z-10">
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 scale-100 group-hover:scale-110 transition-all duration-700 ease-out"
                  />
                  {/* Subtle golden radial shade over image */}
                  <div className="absolute inset-0 bg-amber-950/5 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Micro rotation badge element behind the circle */}
                <div className="absolute inset-0 border border-dashed border-amber-800/20 rounded-full scale-95 group-hover:scale-105 group-hover:rotate-45 transition-all duration-700 ease-out pointer-events-none" />
              </div>
              
              {/* Title & Micro Typography */}
              <div className="text-center max-w-[160px] transform transition-transform duration-300 group-hover:translate-y-[-2px]">
                <h3 className="text-[15px] font-serif font-bold text-stone-900 tracking-wide mb-1 transition-colors duration-300 group-hover:text-amber-800">
                  {category.name}
                </h3>
                <p className="text-[11px] text-stone-400 font-medium leading-tight line-clamp-2 px-1 group-hover:text-stone-600 transition-colors duration-300">
                  {category.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-20">
          <a 
            href="/products" 
            className="inline-flex items-center gap-3 px-8 py-3.5 border-2 border-stone-900 hover:border-amber-800 bg-stone-900 hover:bg-amber-800 text-[#FCFBF7] text-xs font-bold tracking-widest uppercase rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
          >
            <span>Explore All Products</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </section>
  );
};

export default ProductCategories;