import Logo from "../../../public/img/sankalps.png";

const Footer = () => {
  return (
    <footer className="bg-[#1C1A17] text-[#FAF9F5] pt-20 pb-12 relative overflow-hidden border-t border-stone-800/40">

      {/* Subtle Bottom Ambient Glow */}
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[200px] bg-amber-900/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-16 border-b border-stone-800/60">

          {/* ⚜️ BRAND IDENTITY COLUMN */}
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <img src={Logo} alt="Logo" className="h-12 w-auto mb-2" />
              <div className="flex flex-col justify-center">
                <span className="text-2xl font-medium tracking-normal font-noto transition-colors duration-300 group-hover:text-amber-800">
                  संकल्प पूजा भंडार
                </span>
                <span className="text-[9px] font-bold tracking-[0.15em] text-amber-700/80 uppercase font-sans mt-1">
                  Sankalp Pooja Bhandar
                </span>
              </div>
            </div>
            <p className="text-stone-400 text-[13px] leading-relaxed tracking-wide font-medium">
              सनातन परंपराओं की शुद्धता और सात्विकता को आपके द्वार तक पहुंचाने का एक पावन माध्यम। वैदिक रीति से परीक्षित सर्वोत्कृष्ट पूजन सामग्री।
            </p>

            {/* Clean Premium Social SVGs (No broken FontAwesome classes) */}
            <div className="flex space-x-4 pt-2">
              {['facebook', 'instagram', 'twitter'].map((platform) => (
                <a
                  key={platform}
                  href="#"
                  className="w-8 h-8 rounded-lg bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-400 hover:text-amber-500 hover:border-amber-500/40 transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  <span className="sr-only">{platform}</span>
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    {platform === 'facebook' && <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />}
                    {platform === 'instagram' && <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />}
                    {platform === 'twitter' && <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* ⚡ QUICK LINKS WITH MICRO-TRACE ANIMATION */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.2em] text-stone-200 uppercase mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3.5 text-[13px] font-medium text-stone-400">
              {[
                { label: 'मुख्य पृष्ठ (Home)', path: '/' },
                { label: 'सामाग्री सूची (Products)', path: '/products' },
                { label: 'हमारे बारे में (About Us)', path: '/about' },
                { label: 'संपर्क सूत्र (Contact)', path: '/contact' }
              ].map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    className="group relative inline-flex items-center transition-all duration-300 hover:text-amber-500 hover:translate-x-1"
                  >
                    <span>{link.label}</span>
                    <span className="absolute bottom-[-2px] left-0 w-full h-[1px] bg-amber-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ⚡ CUSTOMER SERVICE LINKS */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.2em] text-stone-200 uppercase mb-6">
              Customer Support
            </h3>
            <ul className="space-y-3.5 text-[13px] font-medium text-stone-400">
              {[
                { label: 'सामान्य प्रश्न (FAQ)', path: '/faq' },
                { label: 'वितरण नीति (Shipping)', path: '/shipping' },
                { label: 'वापसी नियम (Returns)', path: '/returns' },
                { label: 'गोपनीयता नीति (Privacy)', path: '/privacy' }
              ].map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    className="group relative inline-flex items-center transition-all duration-300 hover:text-amber-500 hover:translate-x-1"
                  >
                    <span>{link.label}</span>
                    <span className="absolute bottom-[-2px] left-0 w-full h-[1px] bg-amber-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 📍 REALISTIC CONTACT CORNER */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.2em] text-stone-200 uppercase mb-6">
              Contact Ashram Office
            </h3>
            <ul className="space-y-4 text-[13px] font-medium text-stone-400">
              <li className="flex items-start gap-2.5">
                <span className="text-amber-600 mt-0.5">📍</span>
                <span className="leading-relaxed">संकल्प फाउंडेशन, वैदिक मार्ग, वाराणसी, उत्तर प्रदेश - २२१००१</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="text-amber-600">📞</span>
                <span>+९१ (५४२) २४५-६७८९</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="text-amber-600">✉️</span>
                <span className="lowercase">support@mysankalp.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright Frame */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[12px] font-medium text-stone-500">
          <p>&copy; {new Date().getFullYear()} संकल्प (MySankalp). सर्वाधिकार सुरक्षित।</p>
          <div className="flex gap-6 text-[11px] uppercase tracking-wider">
            <span className="text-stone-600">Made with Pure Devotion</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;