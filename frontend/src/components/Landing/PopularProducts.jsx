import React from 'react';

const PopularProducts = () => {
  const products = [
    {
      id: 1,
      name: "वैदिक हवन सामग्री",
      price: "₹299",
      originalPrice: "₹399",
      image: "/img/img3.jpg",
      category: "पूजा सामग्री"
    },
    {
      id: 2,
      name: "प्रीमियम अगरबत्ती सेट",
      price: "₹149",
      originalPrice: "₹199",
      image: "/img/img2.jpg",
      category: "दिव्य सुगंध"
    },
    {
      id: 3,
      name: "हस्तशिल्प पीतल पूजा थाली",
      price: "₹499",
      originalPrice: "₹699",
      image: "/img/img8.webp",
      category: "पूजा पात्र"
    },
    {
      id: 4,
      name: "गंगोत्री पवित्र गंगाजल",
      price: "₹99",
      originalPrice: "₹120",
      image: "/img/img4.jpg",
      category: "पवित्र जल"
    }
  ];

  return (
    <section className="py-24 bg-[#FCFBF7] border-b border-stone-200/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Luxury Alignment */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-16 gap-4">
          <div>
            <span className="text-[10px] font-bold tracking-[0.25em] text-amber-700/80 uppercase block mb-2">
              Curated Favorites
            </span>
            <h2 className="text-3xl font-serif font-black text-stone-900 tracking-tight">
              Popular Products
            </h2>
          </div>
          <a 
            href="/products" 
            className="group flex items-center gap-2 text-xs font-bold tracking-widest text-amber-800 uppercase transition-colors hover:text-stone-900"
          >
            <span>See All Products</span>
            <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>

        {/* ⚡ UNIQUE ANIMATION: Slide-Up Action Frame Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map(product => (
            <div 
              key={product.id} 
              className="group relative bg-[#FAF9F5] rounded-2xl border border-stone-200/60 overflow-hidden transition-all duration-400 hover:shadow-[0_20px_50px_rgba(44,42,38,0.05)] flex flex-col h-full"
            >
              
              {/* Premium Subtle Badge */}
              <div className="absolute top-4 left-4 z-20">
                <span className="bg-amber-800/90 backdrop-blur-md text-[#FCFBF7] text-[9px] font-bold tracking-widest px-2.5 py-1 rounded-md uppercase shadow-sm">
                  Special Offer
                </span>
              </div>

              {/* Product Image Frame with Dual Layer Mask Effect */}
              <div className="h-64 bg-stone-100 overflow-hidden relative w-full border-b border-stone-200/30">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105"
                />
                
                {/* Micro Dark Vignette Mask on Hover */}
                <div className="absolute inset-0 bg-stone-950/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>

              {/* Details Content Box */}
              <div className="p-6 flex flex-col flex-grow relative bg-[#FAF9F5]">
                
                {/* Meta Layer */}
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[10px] font-bold text-amber-700/80 uppercase tracking-wider">
                    {product.category}
                  </span>
                  
                  {/* Classy Stars without harsh stroke */}
                  <div className="flex text-amber-500/80">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="h-3 w-3 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-base font-serif font-bold text-stone-900 mb-4 tracking-wide group-hover:text-amber-800 transition-colors duration-300">
                  {product.name}
                </h3>

                {/* Pricing Structure */}
                <div className="flex items-baseline gap-2 mt-auto">
                  <span className="font-serif font-bold text-lg text-stone-900">{product.price}</span>
                  <span className="text-xs text-stone-400 line-through font-medium">{product.originalPrice}</span>
                </div>

                {/* 🔄 UNIQUE SLIDE-UP DRAWER BUTTON LAYER */}
                <div className="absolute inset-x-0 bottom-0 bg-[#FAF9F5] p-5 border-t border-stone-200/50 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400 cubic-bezier(0.16, 1, 0.3, 1) z-10">
                  <button className="w-full bg-stone-900 hover:bg-amber-800 text-[#FCFBF7] py-3 px-4 rounded-xl text-xs font-bold tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 shadow-sm hover:shadow-md">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                    <span>Add To Cart</span>
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PopularProducts;