import React, { useState } from "react";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here (e.g., send to API)
    alert("संदेश भेजा गया! हम जल्द ही आपसे संपर्क करेंगे।");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative py-36 bg-[#FCFBF7] overflow-hidden border-b border-stone-200/40">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[400px] bg-gradient-to-tr from-amber-100/20 via-orange-100/10 to-transparent rounded-full blur-[140px] pointer-events-none animate-[auraPulse_8s_ease-in-out_infinite]" />

        <div className="absolute inset-0 opacity-[0.015] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="text-[10px] font-bold tracking-[0.35em] text-amber-700/90 uppercase block mb-4 animate-[slideUp_0.8s_ease-out]">
            Establish a Divine Connection
          </span>

          <h1 className="text-4xl md:text-5xl font-serif font-black text-stone-900 tracking-tight mb-6 leading-tight animate-[slideUp_1s_ease-out]">
            आश्रम संपर्क एवं <span className="text-amber-800">संवाद पीठ</span>
          </h1>

          <p className="text-stone-500 text-[15px] sm:text-base max-w-2xl mx-auto leading-relaxed tracking-wide font-medium mb-12 animate-[slideUp_1.2s_ease-out]">
            संकल्प अधिष्ठान से जुड़ने के लिए आपका स्वागत है। किसी भी सामग्री की
            शास्त्रीय प्रामाणिकता, अनुष्ठान मार्गदर्शन अथवा अपनी जिज्ञासा के
            समाधान हेतु नीचे दिए गए माध्यमों से हमारे संवाद प्रभाग से संपर्क
            करें।
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 animate-[slideUp_1.4s_ease-out]">
            <a
              href="#contact-form"
              className="group relative bg-stone-900 hover:bg-amber-800 text-[#FCFBF7] text-xs font-bold tracking-widest uppercase py-4 px-8 rounded-xl transition-all duration-300 flex items-center gap-2 shadow-sm hover:shadow-md cursor-pointer"
            >
              <span>संदेश पत्र भरें</span>
              <svg
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                />
              </svg>
            </a>

            <a
              href="#map"
              className="text-xs font-bold tracking-widest uppercase text-stone-700 hover:text-stone-900 border border-stone-300 hover:border-stone-900 py-4 px-8 rounded-xl transition-all duration-300 bg-transparent hover:bg-stone-50"
            >
              अधिष्ठान स्थिति देखें
            </a>
          </div>
        </div>

        <style
          dangerouslySetInnerHTML={{
            __html: `
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes auraPulse {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.8; }
          50% { transform: translate(-50%, -50%) scale(1.05); opacity: 1; }
        }
      `,
          }}
        />
      </section>

      {/* Contact Form and Info */}
      <section
        id="contact-form"
        className="py-24 bg-[#FCFBF7] relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            {/* 📬 LEFT COLUMN: THE PREMIUM MINIMALIST FORM PANEL (7 Columns) */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-2 text-left">
                <span className="text-[10px] font-bold tracking-[0.25em] text-amber-700/80 uppercase block">
                  Direct Correspondence
                </span>
                <h2 className="text-3xl font-serif font-bold text-stone-900 tracking-wide">
                  हमें संदेश भेजें
                </h2>
                <p className="text-[13px] text-stone-400 font-medium tracking-wide">
                  कोई सामान्य प्रश्न अथवा जिज्ञासा? नीचे दिया गया विवरण पत्र
                  भरें, हमारा संवाद प्रकोष्ठ २४ घंटे के भीतर आपसे संपर्क करेगा।
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="bg-[#FAF9F5] border border-stone-200/60 p-8 sm:p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(44,42,38,0.01)] space-y-6 text-left"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* NAME FIELD */}
                  <div className="space-y-2">
                    <label
                      className="block text-[11px] font-bold tracking-wider text-stone-700 uppercase"
                      htmlFor="name"
                    >
                      पूरा नाम
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-[#FCFBF7] px-4 py-3.5 border border-stone-200 rounded-xl text-sm text-stone-800 placeholder-stone-300 focus:outline-none focus:border-stone-900 focus:bg-white transition-all duration-300 font-medium"
                      placeholder="उदा. आचार्य देवव्रत"
                      required
                    />
                  </div>

                  {/* EMAIL FIELD */}
                  <div className="space-y-2">
                    <label
                      className="block text-[11px] font-bold tracking-wider text-stone-700 uppercase"
                      htmlFor="email"
                    >
                      ईमेल पता
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-[#FCFBF7] px-4 py-3.5 border border-stone-200 rounded-xl text-sm text-stone-800 placeholder-stone-300 focus:outline-none focus:border-stone-900 focus:bg-white transition-all duration-300 font-medium"
                      placeholder="username@domain.com"
                      required
                    />
                  </div>
                </div>

                {/* SUBJECT FIELD */}
                <div className="space-y-2">
                  <label
                    className="block text-[11px] font-bold tracking-wider text-stone-700 uppercase"
                    htmlFor="subject"
                  >
                    संवाद का विषय
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full bg-[#FCFBF7] px-4 py-3.5 border border-stone-200 rounded-xl text-sm text-stone-800 placeholder-stone-300 focus:outline-none focus:border-stone-900 focus:bg-white transition-all duration-300 font-medium"
                    placeholder="उदा. महाअनुष्ठान सामग्री व्यवस्था हेतु"
                    required
                  />
                </div>

                {/* MESSAGE FIELD */}
                <div className="space-y-2">
                  <label
                    className="block text-[11px] font-bold tracking-wider text-stone-700 uppercase"
                    htmlFor="message"
                  >
                    आपका विस्तृत संदेश
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    className="w-full bg-[#FCFBF7] px-4 py-3.5 border border-stone-200 rounded-xl text-sm text-stone-800 placeholder-stone-300 focus:outline-none focus:border-stone-900 focus:bg-white transition-all duration-300 font-medium resize-none"
                    placeholder="अपनी जिज्ञासा अथवा आवश्यक सामग्री विवरण यहाँ लिखें..."
                    required
                  ></textarea>
                </div>

                {/* SUBMIT BUTTON WITH RADIAL FILL SWIPE */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-stone-900 hover:bg-amber-800 text-[#FCFBF7] py-4 px-6 text-xs font-bold tracking-widest uppercase rounded-xl transition-colors duration-300 shadow-sm hover:shadow-md cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>संदेश संप्रेषित करें</span>
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                      />
                    </svg>
                  </button>
                </div>
              </form>
            </div>

            {/* 🏛️ RIGHT COLUMN: ARCHITECTURAL SIDEBAR (5 Columns) */}
            <aside className="lg:col-span-5 space-y-8 w-full">
              <div className="space-y-2 text-left">
                <span className="text-[10px] font-bold tracking-[0.25em] text-amber-700/80 uppercase block">
                  The Office Core
                </span>
                <h2 className="text-3xl font-serif font-bold text-stone-900 tracking-wide">
                  अधिष्ठान विवरण
                </h2>
              </div>

              {/* Split Grid Matrix */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 text-left">
                {/* ADDRESS ITEM */}
                <div className="group bg-[#FAF9F5] p-5 rounded-2xl border border-stone-200/40 transition-all duration-300 hover:bg-white hover:shadow-[0_15px_30px_rgba(44,42,38,0.03)] flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-100/40 text-amber-800 flex items-center justify-center shrink-0 group-hover:bg-amber-800 group-hover:text-white transition-colors duration-300">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25s-7.5-4.108-7.5-11.25a7.5 7.5 0 1115 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-1">
                      मुख्य पीठ कार्यालय
                    </h4>
                    <p className="text-[13px] text-stone-700 font-medium leading-relaxed">
                      १२३ संकल्प मार्ग, आध्यात्मिक प्रभाग, नई दिल्ली, ११०००१
                    </p>
                  </div>
                </div>

                {/* PHONE ITEM */}
                <div className="group bg-[#FAF9F5] p-5 rounded-2xl border border-stone-200/40 transition-all duration-300 hover:bg-white hover:shadow-[0_15px_30px_rgba(44,42,38,0.03)] flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-100/40 text-amber-800 flex items-center justify-center shrink-0 group-hover:bg-amber-800 group-hover:text-white transition-colors duration-300">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.25 6.622a10.114 10.114 0 0011.315 11.315l2.257-2.257a1.35 1.35 0 011.41-.336c.583.188 1.203.289 1.845.289 1.838 0 3.33-1.492 3.33-3.33V4.67c0-1.838-1.492-3.33-3.33-3.33-1.843 0-2.463.101-3.045.289a1.35 1.35 0 01-1.41.336L13.53 4.182z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-1">
                      संवाद दूरभाष
                    </h4>
                    <p className="text-[13px] text-stone-700 font-medium">
                      <a
                        href="tel:+919876543210"
                        className="hover:text-amber-800 transition-colors"
                      >
                        +९१ ९८७६५ ४३२१०
                      </a>
                    </p>
                  </div>
                </div>

                {/* EMAIL ITEM */}
                <div className="group bg-[#FAF9F5] p-5 rounded-2xl border border-stone-200/40 transition-all duration-300 hover:bg-white hover:shadow-[0_15px_30px_rgba(44,42,38,0.03)] flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-100/40 text-amber-800 flex items-center justify-center shrink-0 group-hover:bg-amber-800 group-hover:text-white transition-colors duration-300">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-1">
                      इलेक्ट्रॉनिक डाक पत्र
                    </h4>
                    <p className="text-[13px] text-stone-700 font-medium">
                      <a
                        href="mailto:info@sankalp.com"
                        className="hover:text-amber-800 transition-colors"
                      >
                        info@sankalp.com
                      </a>
                    </p>
                  </div>
                </div>

                {/* HOURS ITEM */}
                <div className="group bg-[#FAF9F5] p-5 rounded-2xl border border-stone-200/40 transition-all duration-300 hover:bg-white hover:shadow-[0_15px_30px_rgba(44,42,38,0.03)] flex gap-4 sm:col-span-2 lg:col-span-1">
                  <div className="w-10 h-10 rounded-xl bg-amber-100/40 text-amber-800 flex items-center justify-center shrink-0 group-hover:bg-amber-800 group-hover:text-white transition-colors duration-300">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-1">
                      दर्शन एवं संवाद समय
                    </h4>
                    <p className="text-[13px] text-stone-700 font-medium leading-relaxed">
                      सोमवार - शनिवार: सुबह ०९:०० - रात्रि ०८:०० <br />
                      <span className="text-stone-400 font-semibold">
                        रविवार: प्रभाग विश्राम
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {/* 🗺️ MAP EMBED CONTAINER */}
              <div id="map" className="space-y-3 text-left pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  अधिष्ठान भू-स्थिति
                </h4>
                <div className="rounded-[2rem] overflow-hidden border border-stone-200/50 shadow-[0_15px_40px_rgba(44,42,38,0.02)] bg-stone-100">
                  <iframe
                    title="Sankalp location map"
                    src="https://www.google.com/maps?q=New+Delhi+India&output=embed"
                    width="100%"
                    height="260"
                    className="block filter grayscale-[20%] contrast-[110%] hover:grayscale-0 transition-all duration-500"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
                <div className="pt-1">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=New+Delhi+India"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-amber-800 hover:text-stone-900 uppercase transition-colors"
                  >
                    <span>Google Maps पर स्थिति खोलें</span>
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
                        d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
