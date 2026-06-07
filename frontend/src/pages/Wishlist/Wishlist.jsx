import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

const Wishlist = () => {
  const { addToCart } = useCart();
  const [wishlistItems, setWishlistItems] = useState([
    {
      id: 1,
      name: "Wireless Bluetooth Headphones",
      price: 99.99,
      image: "/img/img1.jpg",
      description: "High-quality wireless headphones with noise cancellation.",
    },
    {
      id: 2,
      name: "Cotton T-Shirt",
      price: 19.99,
      image: "/img/img2.jpg",
      description: "Comfortable cotton t-shirt in various colors.",
    },
  ]);

  const removeFromWishlist = (id) => {
    setWishlistItems(wishlistItems.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] py-12 pt-28 transition-all duration-300">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="border-b border-stone-200/60 pb-6 mb-12 text-left space-y-1">
          <span className="text-[10px] font-bold tracking-[0.25em] text-amber-700 uppercase block">
            Saved Artifacts
          </span>
          <h1 className="text-3xl font-serif font-bold text-stone-900 tracking-wide">
            My Wishlist
          </h1>
        </div>

        {wishlistItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {wishlistItems.map((item) => (
              <div
                key={item.id}
                className="group bg-[#FCFBF7] border border-stone-200/40 rounded-[2rem] overflow-hidden hover:bg-white hover:shadow-[0_30px_60px_rgba(44,42,38,0.04)] hover:border-stone-300/80 transition-all duration-500 flex flex-col relative"
              >
                <button
                  onClick={() => removeFromWishlist(item.id)}
                  className="absolute top-4 right-4 z-10 w-8 h-8 bg-white/80 backdrop-blur-md border border-stone-200/40 rounded-full flex items-center justify-center text-stone-500 hover:bg-stone-900 hover:text-white hover:scale-105 transition-all duration-300 cursor-pointer shadow-sm"
                  title="Remove Item"
                >
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>

                {/* IMAGE AREA WITH TRACE ZOOM CANVAS */}
                <div className="w-full h-64 bg-stone-100/50 overflow-hidden relative border-b border-stone-100">
                  <img
                    src={item.image || "/img/placeholder.jpg"}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
                    onError={(e) => {
                      e.target.src = "/img/placeholder.jpg";
                    }}
                  />
                </div>

                <div className="p-6 flex flex-col flex-grow text-left space-y-4">
                  <div className="space-y-1.5 flex-grow">
                    <h3 className="text-base font-serif font-bold text-stone-900 tracking-wide line-clamp-1 group-hover:text-amber-800 transition-colors duration-300">
                      {item.name}
                    </h3>
                    <p className="text-[13px] text-stone-400 font-medium leading-relaxed tracking-wide line-clamp-2">
                      {item.description ||
                        "No description provided for this curated collection artifact."}
                    </p>
                  </div>

                  {/* PRICE & INTERACTIVE ADD-TO-CART PLATFORM */}
                  <div className="pt-4 border-t border-stone-200/40 flex items-center justify-between gap-3">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold tracking-wider text-stone-400 uppercase">
                        Price
                      </span>
                      <span className="text-lg font-serif font-black text-stone-900">
                        ${item.price.toFixed(2)}
                      </span>
                    </div>

                    {/* SLICK PREMIUM CTA */}
                    <button
                      onClick={() => addToCart(item)}
                      className="inline-flex items-center justify-center bg-stone-900 hover:bg-amber-800 text-[#FCFBF7] text-[10px] font-bold tracking-widest uppercase py-3.5 px-5 rounded-xl transition-colors duration-300 cursor-pointer shadow-sm hover:shadow-md gap-1.5 shrink-0"
                    >
                      <span>Add to Bag</span>
                      <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.5}
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* 📭 CLEAN MINIMALIST EMPTY ARCHIVE CANVAS */
          <div className="text-center py-28 border border-dashed border-stone-200 rounded-[2.5rem] bg-[#FCFBF7] max-w-2xl mx-auto px-6">
            <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-6 text-stone-300">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                />
              </svg>
            </div>
            <h2 className="text-lg font-serif font-bold text-stone-800 uppercase tracking-widest mb-2">
              Your Wishlist is Empty
            </h2>
            <p className="text-xs text-stone-400 font-medium tracking-wide max-w-sm mx-auto mb-8 leading-relaxed">
              Save pieces you admire for later. Once you add items to your
              wishlist, they will reside elegantly in this gallery.
            </p>
            <Link
              to="/products"
              className="inline-flex bg-stone-900 hover:bg-amber-800 text-[#FCFBF7] text-xs font-bold tracking-widest uppercase py-4 px-8 rounded-xl transition-colors duration-300 shadow-sm hover:shadow-md"
            >
              Explore Curated Boutique
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
