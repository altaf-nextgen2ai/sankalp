import React from "react";
import {
  FaHeart,
  FaUsers,
  FaStar,
  FaLeaf,
  FaQuoteLeft,
  FaAward,
} from "react-icons/fa";

const About = () => {
  const teamMembers = [
    { name: "राजेश शर्मा", role: "संस्थापक", image: "/img/team1.jpg" },
    {
      name: "प्रिया वर्मा",
      role: "ग्राहक सेवा प्रमुख",
      image: "/img/team2.jpg",
    },
    { name: "अमित कुमार", role: "उत्पाद विशेषज्ञ", image: "/img/team3.jpg" },
  ];

  const testimonials = [
    {
      name: "सुनीता देवी",
      text: "संकल्प की सामग्री से मेरी पूजा अनुभव बहुत बेहतर हुआ।",
    },
    { name: "विकास सिंह", text: "उच्च गुणवत्ता और समय पर डिलीवरी। धन्यवाद!" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      <section className="relative py-28 bg-[#FCFBF7] overflow-hidden border-b border-stone-200/30">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] bg-gradient-to-r from-amber-100/20 to-orange-100/10 rounded-full blur-[130px] pointer-events-none" />

        <div className="absolute inset-0 opacity-[0.015] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="text-[10px] font-bold tracking-[0.3em] text-amber-700/80 uppercase block mb-4 animate-[softReveal_0.8s_ease-out]">
            Our Eternal Essence
          </span>

          <h1 className="text-4xl md:text-5xl font-serif font-black text-stone-900 tracking-tight mb-6 leading-tight animate-[softReveal_1s_ease-out]">
            वैदिक शुद्धता एवं अटूट{" "}
            <span className="text-amber-800">विश्वास का आधार</span>
          </h1>

          <p className="text-stone-500 text-[15px] sm:text-base max-w-3xl mx-auto leading-relaxed tracking-wide font-medium animate-[softReveal_1.2s_ease-out]">
            २०१० से निरंतर, संकल्प परिवार भारतीय सनातन संस्कृति की समृद्ध विरासत
            और सात्विकता को आपके जीवन में समाहित करने के लिए पूरी निष्ठा के साथ
            समर्पित है। हम केवल उत्पाद नहीं, अपितु एक पावन अनुभव साझा करते हैं।
          </p>
        </div>
      </section>

      <section className="py-24 bg-[#FAF9F5] border-b border-stone-200/40 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-20">
            <div className="w-full lg:w-1/2 relative group">
              <div className="absolute inset-4 border-2 border-dashed border-amber-800/15 rounded-[2rem] translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 group-hover:rotate-1 transition-all duration-700 ease-out pointer-events-none" />

              <div className="w-full h-[400px] sm:h-[480px] rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(44,42,38,0.04)] border border-stone-200/50 bg-stone-100 relative z-10 transition-transform duration-500 group-hover:scale-[1.005]">
                <img
                  src="/img/poster2.png"
                  alt="संकल्प अधिष्ठान पृष्ठभूमि"
                  className="w-full h-full object-cover filter grayscale-[15%] group-hover:grayscale-0 scale-100 group-hover:scale-105 transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1)"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-amber-950/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <div className="absolute -top-4 -left-3 bg-[#FCFBF7] border border-stone-200/60 text-stone-800 text-[10px] font-bold tracking-widest uppercase px-4 py-2 rounded-xl shadow-sm z-20">
                Est. 2010
              </div>
            </div>

            <div className="w-full lg:w-1/2 space-y-6 text-left">
              <div className="space-y-2">
                <span className="text-[10px] font-bold tracking-[0.25em] text-amber-700/80 uppercase block">
                  The Genesis
                </span>
                <h2 className="text-3xl font-serif font-bold text-stone-900 tracking-wide">
                  स्थापना एवं संकल्प यात्रा
                </h2>
              </div>

              <div className="space-y-5 text-[14px] text-stone-500 leading-relaxed tracking-wide font-medium">
                <p>
                  हमारे इस अनुष्ठान की नींव वर्ष २०१० में रखी गई थी, जब हमने
                  समाज में प्रामाणिक और शास्त्रोक्त शुद्ध पूजा सामग्री के भारी
                  अभाव को महसूस किया। बाजार की व्यावसायिकता के बीच सात्विकता
                  लुप्त हो रही थी, जिससे श्रद्धालुओं का भरोसा डगमगा रहा था।
                </p>
                <p>
                  इसी अभाव को दूर करने के लिए हमने{" "}
                  <strong className="text-stone-800 font-semibold">
                    "संकल्प"
                  </strong>{" "}
                  की शुरुआत की। हमने सीधे सुदूर क्षेत्रों से जुड़े पारंपरिक
                  शिल्पकारों, गंगा तट के प्रामाणिक स्रोतों और शुद्ध जड़ी-बूटियों
                  के संग्रहकर्ताओं से संपर्क साधा, ताकि सामग्री की मूल शुद्धता
                  से कभी समझौता न हो।
                </p>
                <p className="border-l-2 border-amber-700/50 pl-4 text-stone-600 italic bg-stone-200/10 py-2 pr-2 rounded-r-lg">
                  "हमारा विश्वास केवल व्यवसाय तक सीमित नहीं है, बल्कि प्रत्येक
                  भक्त की पूजा और अर्चना की पवित्रता को अक्षुण्ण बनाए रखने का एक
                  सात्विक दायित्व है।"
                </p>
              </div>

              {/* Architectural Value Badges */}
              <div className="flex gap-8 pt-4">
                <div>
                  <div className="font-serif font-bold text-xl text-stone-900">
                    150K+
                  </div>
                  <div className="text-[11px] font-bold text-stone-400 uppercase tracking-wider mt-0.5">
                    संतुष्ट यजमान
                  </div>
                </div>
                <div className="w-[1px] bg-stone-200" />
                <div>
                  <div className="font-serif font-bold text-xl text-stone-900">
                    100%
                  </div>
                  <div className="text-[11px] font-bold text-stone-400 uppercase tracking-wider mt-0.5">
                    शास्त्रीय शुद्धता
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes softReveal {
          from { opacity: 0; filter: blur(5px); transform: translateY(10px); }
          to { opacity: 1; filter: blur(0); transform: translateY(0); }
        }
      `,
        }}
      />
      <section className="py-24 bg-[#FCFBF7] border-b border-stone-200/40 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[10px] font-bold tracking-[0.25em] text-amber-700/80 uppercase block mb-3">
              Our Core Philosophy
            </span>
            <h2 className="text-3xl font-serif font-black text-stone-900 tracking-tight">
              हमारा पावन ध्येय एवं संकल्प
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {/* MISSION CARD - COLOR SHIFT ANIMATION */}
            <div className="group relative bg-[#FAF9F5] p-10 lg:p-12 rounded-[2rem] border border-stone-200/60 transition-all duration-500 ease-out hover:bg-stone-900 text-left flex flex-col justify-between shadow-[0_15px_40px_rgba(44,42,38,0.02)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.12)]">
              <div>
                {/* Custom Elegant Devotional Icon Box */}
                <div className="w-14 h-14 rounded-2xl bg-amber-100/50 group-hover:bg-amber-800/30 flex items-center justify-center text-amber-800 group-hover:text-amber-400 transition-colors duration-500 mb-8">
                  <svg
                    className="w-7 h-7"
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
                <h3 className="text-2xl font-serif font-bold text-stone-900 group-hover:text-[#FCFBF7] transition-colors duration-500 mb-4">
                  सात्विक मिशन
                </h3>
                <p className="text-[14px] text-stone-500 group-hover:text-stone-400 transition-colors duration-500 leading-relaxed font-medium tracking-wide">
                  सनातन धर्म की मर्यादा के अनुकूल, सर्वोत्कृष्ट और पूर्ण रूप से
                  शुद्ध वैदिक पूजा सामग्री को सुलभ और प्रामाणिक रूप से उपलब्ध
                  कराना, ताकि प्रत्येक श्रद्धालु बिना किसी संशय के अपनी
                  आध्यात्मिक चेतना को जागृत कर सके।
                </p>
              </div>
              <div className="mt-8 text-[11px] font-bold tracking-widest text-amber-700 group-hover:text-amber-400 uppercase">
                Pure Devotion &bull; Always
              </div>
            </div>

            {/* VISION CARD - COLOR SHIFT ANIMATION */}
            <div className="group relative bg-[#FAF9F5] p-10 lg:p-12 rounded-[2rem] border border-stone-200/60 transition-all duration-500 ease-out hover:bg-stone-900 text-left flex flex-col justify-between shadow-[0_15px_40px_rgba(44,42,38,0.02)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.12)]">
              <div>
                {/* Custom Spiritual Flame/Leaf Icon Box */}
                <div className="w-14 h-14 rounded-2xl bg-amber-100/50 group-hover:bg-amber-800/30 flex items-center justify-center text-amber-800 group-hover:text-amber-400 transition-colors duration-500 mb-8">
                  <svg
                    className="w-7 h-7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 2.25V4.5m0 15v2.25m6.75-9h2.25m-17.25 0h2.25M18.364 5.636l-1.591 1.591M6.545 17.455l-1.591 1.591m13.41 0l-1.591-1.591M6.545 6.545L4.954 4.95"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-serif font-bold text-stone-900 group-hover:text-[#FCFBF7] transition-colors duration-500 mb-4">
                  दूरदर्शी विजन
                </h3>
                <p className="text-[14px] text-stone-500 group-hover:text-stone-400 transition-colors duration-500 leading-relaxed font-medium tracking-wide">
                  वैश्विक स्तर पर सनातन संस्कृति के सबसे विश्वसनीय डिजिटल
                  प्रतिष्ठान के रूप में स्थापित होना, जो प्राचीन ऋषि-मुनियों के
                  पारंपरिक मूल्यों और शुचिता को आधुनिक तकनीकों के माध्यम से
                  जोड़कर नई पीढ़ी को प्रेरित करे।
                </p>
              </div>
              <div className="mt-8 text-[11px] font-bold tracking-widest text-amber-700 group-hover:text-amber-400 uppercase">
                Sustaining Heritage &bull; Forever
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ⚜️ SECTION 2: WHY CHOOSE US (STAGGERED BORDER TRACE MATRIX) */}
      <section className="py-24 bg-[#FAF9F5] border-b border-stone-200/40 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="text-[10px] font-bold tracking-[0.25em] text-amber-700/80 uppercase block mb-3">
              Why Choose Us
            </span>
            <h2 className="text-3xl font-serif font-black text-stone-900 tracking-tight">
              सर्वोच्चता एवं प्रामाणिकता का चयन क्यों?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* FEATURE CARD 1 - LINE TRACE REVEAL */}
            <div className="group relative bg-[#FCFBF7] p-8 sm:p-10 rounded-2xl border border-stone-200/50 transition-all duration-400 hover:shadow-[0_20px_50px_rgba(44,42,38,0.04)] text-left flex flex-col justify-between">
              {/* Dynamic Line-Trace Triggers */}
              <div className="absolute top-0 left-0 w-0 h-[2px] bg-amber-700 group-hover:w-full transition-all duration-500 ease-out rounded-full" />
              <div className="absolute top-0 left-0 h-0 w-[2px] bg-amber-700 group-hover:h-full transition-all duration-500 ease-out rounded-full" />

              <div>
                <div className="text-amber-800 font-serif text-3xl font-extrabold opacity-20 group-hover:opacity-100 group-hover:text-amber-700 transition-all duration-300 mb-6 block">
                  ०१
                </div>
                <h3 className="text-lg font-serif font-bold text-stone-900 mb-3 tracking-wide">
                  विद्वान आचार्य पैनल
                </h3>
                <p className="text-[13px] text-stone-400 font-medium leading-relaxed tracking-wide">
                  हमारी सभी सामग्रियां कर्मकांड के प्रकांड आचार्यों और आर्ष
                  ग्रंथों के निर्देशानुसार चुनी जाती हैं, ताकि आपकी पूजा सर्वथा
                  शास्त्रोक्त हो।
                </p>
              </div>
            </div>

            {/* FEATURE CARD 2 - LINE TRACE REVEAL */}
            <div className="group relative bg-[#FCFBF7] p-8 sm:p-10 rounded-2xl border border-stone-200/50 transition-all duration-400 hover:shadow-[0_20px_50px_rgba(44,42,38,0.04)] text-left flex flex-col justify-between">
              {/* Dynamic Line-Trace Triggers */}
              <div className="absolute top-0 left-0 w-0 h-[2px] bg-amber-700 group-hover:w-full transition-all duration-500 ease-out rounded-full" />
              <div className="absolute top-0 left-0 h-0 w-[2px] bg-amber-700 group-hover:h-full transition-all duration-500 ease-out rounded-full" />

              <div>
                <div className="text-amber-800 font-serif text-3xl font-extrabold opacity-20 group-hover:opacity-100 group-hover:text-amber-700 transition-all duration-300 mb-6 block">
                  ०२
                </div>
                <h3 className="text-lg font-serif font-bold text-stone-900 mb-3 tracking-wide">
                  शत-प्रतिशत शुचिता
                </h3>
                <p className="text-[13px] text-stone-400 font-medium leading-relaxed tracking-wide">
                  गंगाजल के संवर्धन से लेकर जड़ी-बूटियों की पिसाई तक, सात्विक
                  पैकेजिंग के हर चरण में स्वच्छता और पारंपरिक नियमों का कठोरता
                  से पालन किया जाता है।
                </p>
              </div>
            </div>

            {/* FEATURE CARD 3 - LINE TRACE REVEAL */}
            <div className="group relative bg-[#FCFBF7] p-8 sm:p-10 rounded-2xl border border-stone-200/50 transition-all duration-400 hover:shadow-[0_20px_50px_rgba(44,42,38,0.04)] text-left flex flex-col justify-between">
              {/* Dynamic Line-Trace Triggers */}
              <div className="absolute top-0 left-0 w-0 h-[2px] bg-amber-700 group-hover:w-full transition-all duration-500 ease-out rounded-full" />
              <div className="absolute top-0 left-0 h-0 w-[2px] bg-amber-700 group-hover:h-full transition-all duration-500 ease-out rounded-full" />

              <div>
                <div className="text-amber-800 font-serif text-3xl font-extrabold opacity-20 group-hover:opacity-100 group-hover:text-amber-700 transition-all duration-300 mb-6 block">
                  ०३
                </div>
                <h3 className="text-lg font-serif font-bold text-stone-900 mb-3 tracking-wide">
                  यजमान सर्वोपरि समर्पण
                </h3>
                <p className="text-[13px] text-stone-400 font-medium leading-relaxed tracking-wide">
                  हम आपको सिर्फ एक ग्राहक नहीं, बल्कि इस सात्विक अनुष्ठान का
                  यजमान मानते हैं। आपकी संतुष्टि, समय पर सुरक्षित डिलीवरी हमारा
                  परम कर्तव्य है।
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#FCFBF7] border-b border-stone-200/40 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="text-[10px] font-bold tracking-[0.25em] text-amber-700/80 uppercase block mb-3">
              The Keepers of Purity
            </span>
            <h2 className="text-3xl font-serif font-black text-stone-900 tracking-tight relative inline-block">
              हमारे मार्गदर्शक एवं विशेषज्ञ
              <span className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-12 h-[2px] bg-amber-700/60 rounded-full" />
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="group relative bg-[#FAF9F5] rounded-[2rem] p-6 border border-stone-200/40 transition-all duration-500 hover:bg-white hover:shadow-[0_30px_60px_rgba(44,42,38,0.05)] text-center flex flex-col items-center"
              >
                {/* Premium Rectangular Capsule Image Holder with Ken Burns Zoom */}
                <div className="w-full h-72 rounded-[1.5rem] overflow-hidden bg-stone-100 border border-stone-200/30 mb-6 relative">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover filter grayscale-[20%] group-hover:grayscale-0 scale-100 group-hover:scale-105 transition-all duration-700 cubic-bezier(0.16, 1, 0.3, 1)"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Identity Block */}
                <div className="space-y-1">
                  <h3 className="font-serif font-bold text-lg text-stone-900 group-hover:text-amber-800 transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-[11px] text-stone-400 font-bold tracking-widest uppercase">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🔮 SECTION 2: TESTIMONIALS (FLOATING QUOTE PARALLAX) */}
      <section className="py-24 bg-[#FAF9F5] border-b border-stone-200/40 relative overflow-hidden">
        {/* Ambient Aura Blur behind section */}
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-amber-100/20 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <span className="text-[10px] font-bold tracking-[0.25em] text-amber-700/80 uppercase block mb-3">
              Devotee Devotion
            </span>
            <h2 className="text-3xl font-serif font-black text-stone-900 tracking-tight">
              भक्तों के दिव्य उद्गार
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="group relative bg-[#FCFBF7] p-10 rounded-[2.5rem] border border-stone-200/50 shadow-[0_15px_40px_rgba(44,42,38,0.01)] hover:shadow-[0_25px_50px_rgba(44,42,38,0.04)] transition-all duration-500 flex flex-col justify-between overflow-hidden"
              >
                {/* Luxury Quote Icon Overlay - Moves slightly on hover */}
                <div className="absolute -top-4 right-6 text-stone-200/40 font-serif text-[10rem] select-none pointer-events-none group-hover:text-amber-100/40 group-hover:translate-x-2 transition-all duration-700">
                  “
                </div>

                <div className="relative z-10">
                  <div className="flex gap-1 mb-6 text-amber-600/70">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className="h-3.5 w-3.5 fill-current"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>

                  <p className="text-[14px] text-stone-600 font-medium leading-relaxed tracking-wide italic mb-8 relative z-10">
                    "{testimonial.text}"
                  </p>
                </div>

                <div className="pt-5 border-t border-stone-200/50 mt-auto flex items-center justify-between">
                  <span className="font-serif font-bold text-[14px] text-stone-900 group-hover:text-amber-800 transition-colors duration-300">
                    {testimonial.name}
                  </span>
                  <span className="text-[10px] font-bold text-amber-700/60 uppercase tracking-widest">
                    Verified Yajman
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 bg-[#1C1A17] text-[#FAF9F5] relative overflow-hidden border-b border-stone-800/60">
        {/* Subtle Ambient Heritage Accent in Background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-amber-900/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <span className="text-[10px] font-bold tracking-[0.3em] text-amber-500 block mb-3 uppercase">
              Our Spiritual Footprint
            </span>
            <h2 className="text-3xl font-serif font-black tracking-wide text-white">
              हमारी यात्रा एवं उपलब्धियां
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 text-center">
            {/* CARD 1 */}
            <div className="group relative p-6 rounded-2xl transition-transform duration-500 hover:-translate-y-1">
              {/* Kinetic Background Iris Radial Glow */}
              <div className="absolute inset-0 bg-amber-500/[0.02] rounded-2xl group-hover:bg-amber-500/[0.04] transition-all duration-500" />

              <div className="text-stone-500 group-hover:text-amber-500 transition-colors duration-300 flex justify-center mb-4">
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
                    d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-6.75a1.125 1.125 0 00-1.125 1.125v3.375m9 0M9 10.5h.008v.008H9V10.5zm3 0h.008v.008H12V10.5zm3 0h.008v.008H15V10.5z"
                  />
                </svg>
              </div>
              <h3 className="text-3xl sm:text-4xl font-serif font-black text-white tracking-tight">
                १६+{" "}
                <span className="text-amber-500 text-2xl font-sans">Years</span>
              </h3>
              <p className="text-[12px] text-stone-400 font-bold uppercase tracking-widest mt-2">
                वैदिक अनुभव
              </p>
            </div>

            {/* CARD 2 */}
            <div className="group relative p-6 rounded-2xl transition-transform duration-500 hover:-translate-y-1">
              <div className="absolute inset-0 bg-amber-500/[0.02] rounded-2xl group-hover:bg-amber-500/[0.04] transition-all duration-500" />

              <div className="text-stone-500 group-hover:text-amber-500 transition-colors duration-300 flex justify-center mb-4">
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
                    d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
                  />
                </svg>
              </div>
              <h3 className="text-3xl sm:text-4xl font-serif font-black text-white tracking-tight">
                १.५L+{" "}
                <span className="text-amber-500 text-2xl font-sans">
                  Yajman
                </span>
              </h3>
              <p className="text-[12px] text-stone-400 font-bold uppercase tracking-widest mt-2">
                संतुष्ट श्रद्धालु
              </p>
            </div>

            {/* CARD 3 */}
            <div className="group relative p-6 rounded-2xl transition-transform duration-500 hover:-translate-y-1">
              <div className="absolute inset-0 bg-amber-500/[0.02] rounded-2xl group-hover:bg-amber-500/[0.04] transition-all duration-500" />

              <div className="text-stone-500 group-hover:text-amber-500 transition-colors duration-300 flex justify-center mb-4">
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
                    d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.015a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72M6.75 18h.008v.008H6.75V18zm0-3h.008v.008H6.75V15zm0-3h.008v.008H6.75V12zm3 6h.008v.008H9.75V18zm0-3h.008v.008H9.75V15zm0-3h.008v.008H9.75V12zm3 6h.008v.008H12.75V18zm0-3h.008v.008H12.75V15zm0-3h.008v.008H12.75V12zm3 6h.008v.008H15.75V18zm0-3h.008v.008H15.75V15zm0-3h.008v.008H15.75V12z"
                  />
                </svg>
              </div>
              <h3 className="text-3xl sm:text-4xl font-serif font-black text-white tracking-tight">
                १०८+{" "}
                <span className="text-amber-500 text-2xl font-sans">
                  Categories
                </span>
              </h3>
              <p className="text-[12px] text-stone-400 font-bold uppercase tracking-widest mt-2">
                सामाग्री श्रेणियां
              </p>
            </div>

            {/* CARD 4 */}
            <div className="group relative p-6 rounded-2xl transition-transform duration-500 hover:-translate-y-1">
              <div className="absolute inset-0 bg-amber-500/[0.02] rounded-2xl group-hover:bg-amber-500/[0.04] transition-all duration-500" />

              <div className="text-stone-500 group-hover:text-amber-500 transition-colors duration-300 flex justify-center mb-4">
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
                    d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.83-5.83m0 0a8.974 8.974 0 01-5.832-5.832m5.832 5.83L21 5.56M11.42 15.17l-5.83 5.83A2.652 2.652 0 111.92 17.25l5.83-5.83m3.67 3.75a8.974 8.974 0 01-5.832-5.832m5.832 5.83L1.92 5.56m9.5 9.61a8.978 8.978 0 003.332-3.332m-3.332 3.332a8.978 8.978 0 01-3.332-3.332m3.332 3.332V1.5m0 13.67c0-.447-.1-.884-.294-1.284l-1.558-3.213M11.42 4.83h-.012v.013h.013V4.83z"
                  />
                </svg>
              </div>
              <h3 className="text-3xl sm:text-4xl font-serif font-black text-white tracking-tight">
                २४/७{" "}
                <span className="text-amber-500 text-2xl font-sans">
                  Support
                </span>
              </h3>
              <p className="text-[12px] text-stone-400 font-bold uppercase tracking-widest mt-2">
                आचार्य मार्गदर्शन
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ⚜️ SECTION 2: THE ELITE CALL TO ACTION (SPLIT REVEAL CAPSULE) */}
      <section className="py-24 bg-[#FCFBF7] relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-[#FAF9F5] border border-stone-200/60 rounded-[3rem] p-10 sm:p-16 text-center shadow-[0_30px_70px_rgba(44,42,38,0.02)] relative overflow-hidden group">
            {/* Top Border Flow Accent */}
            <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-amber-800/40 to-transparent scale-x-75 group-hover:scale-x-100 transition-transform duration-700" />

            <span className="text-[10px] font-bold tracking-[0.3em] text-amber-700 block mb-4 uppercase">
              Begin Your Sacred Journey
            </span>

            <h2 className="text-3xl sm:text-4xl font-serif font-black text-stone-900 tracking-tight max-w-2xl mx-auto mb-6 leading-tight">
              शुचिता और सनातनी मूल्यों को अपने <br />
              <span className="text-amber-800">दैनिक जीवन में स्थान दें</span>
            </h2>

            <p className="text-stone-400 text-[14px] max-w-xl mx-auto leading-relaxed tracking-wide font-medium mb-10">
              शास्त्रोक्त विधि से सिद्ध की गई पूजन सामग्री और दुर्लभ विग्रहों के
              माध्यम से अपनी आध्यात्मिक चेतना को एक नई ऊंचाई प्रदान करें। हमारे
              आश्रम कार्यालय से जुड़ें।
            </p>

            {/* ⚡ MAGNETIC SPLIT BUTTON LAYOUT */}
            <div className="flex flex-wrap justify-center items-center gap-4 relative z-20">
              <a
                href="/contact"
                className="group relative bg-stone-900 hover:bg-amber-800 text-[#FCFBF7] py-4 px-10 text-xs font-bold tracking-widest uppercase rounded-xl transition-all duration-300 flex items-center gap-2 shadow-sm hover:shadow-md"
              >
                <span>आश्रम संपर्क सूत्र</span>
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
                href="/products"
                className="py-4 px-10 text-xs font-bold tracking-widest uppercase text-stone-700 hover:text-stone-900 border border-stone-300 hover:border-stone-900 rounded-xl transition-all duration-300 bg-transparent hover:bg-stone-50"
              >
                सामग्री सूची देखें
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
