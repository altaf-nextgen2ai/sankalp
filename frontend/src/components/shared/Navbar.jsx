import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useSelector } from "react-redux";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { logout } = useAuth();
  const { user, isAuthenticated, loading } = useSelector((state) => state.auth);
  const { totalQuantity } = useSelector((state) => state.cart);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isActive = (path) => location.pathname === path;
  const isAuthPage =
    location.pathname === "/login" ||
    location.pathname === "/signup" ||
    location.pathname === "/forgot-password";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-sm shadow-lg"
          : "bg-white/80 backdrop-blur-sm shadow-md"
      }`}
    >
      <div className="bg-[#FCFBF7] border-b border-stone-200/40 sticky top-0 z-50 w-full transition-all duration-300 backdrop-blur-md bg-opacity-95">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center h-24">
            {" "}
            <div className="flex-shrink-0 flex items-center">
              <Link to="/" className="flex items-center group gap-4">
                <div className="relative flex items-center justify-center transition-transform duration-300 group-hover:scale-102">
                  {/* Faltu ka heavy background dabba hata diya, logo ab clean aur free hai */}
                  <img
                    src="/img/sankalps.png"
                    alt="संकल्प Logo"
                    className="h-12 w-auto object-contain filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.02)]"
                  />
                </div>

                <div className="flex flex-col justify-center">
                  <span className="text-2xl font-medium text-stone-900 tracking-normal font-noto transition-colors duration-300 group-hover:text-amber-800">
                    संकल्प पूजा भंडार
                  </span>
                  <span className="text-[9px] font-bold tracking-[0.25em] text-amber-700/80 uppercase font-sans mt-1">
                    Sankalp Pooja Bhandar
                  </span>
                </div>
              </Link>
            </div>
            {/* 📑 DESKTOP NAVIGATION - Sleek, Thin & Professional */}
            <div className="hidden md:block">
              <div className="flex items-center space-x-3">
                {[
                  { name: "Home", path: "/" },
                  { name: "Products", path: "/products" },
                  { name: "About", path: "/about" },
                  { name: "Contact", path: "/contact" },
                  { name: "Profile", path: "/profile" },
                  { name: "Orders", path: "/orders" },
                  { name: "Wishlist", path: "/wishlist" },
                ].map((item) => {
                  const active = isActive(item.path);
                  return (
                    <Link
                      key={item.name}
                      to={item.path}
                      className={`relative px-4 py-2 text-[13px] font-medium tracking-wider uppercase transition-all duration-300 ${
                        active
                          ? "text-amber-800 font-bold"
                          : "text-stone-500 hover:text-stone-900"
                      }`}
                    >
                      <span className="relative z-10">{item.name}</span>
                      {/* Pill bg hata kar luxury brands ki tarah sirf ek sleek fine underline indicator dala hai */}
                      {active && (
                        <span className="absolute bottom-[-4px] left-4 right-4 h-[2px] bg-amber-700 rounded-full" />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
            {/* 🛒 AUTH BUTTONS & UTILITIES - Clean Typography & Perfect Padding */}
            <div className="hidden md:block">
              <div className="flex items-center space-x-6">
                {/* 🛒 PREMIER CART CONSOLE CONTAINER - FIXED COLLAPSIBLE LAYOUT */}
                <Link
                  to="/cart"
                  className={`relative p-2.5 transition-all duration-300 rounded-xl hover:bg-stone-100/40 block ${
                    window.location.pathname === "/cart"
                      ? "text-amber-800"
                      : "text-stone-500 hover:text-stone-900"
                  }`}
                >
                  {/* High-End Clean Minimal Vector Bag Mapping */}
                  <svg
                    className="h-5 w-5 transition-transform duration-300 transform group-hover:scale-105"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.75}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                    />
                  </svg>

                  {totalQuantity > 0 && (
                    <span className="absolute top-0 right-0 bg-amber-800 text-white rounded-full text-[9px] w-4 h-4 flex items-center justify-center font-bold ring-2 ring-[#FCFBF7] shadow-sm transform translate-x-1 -translate-y-1 animate-fade-in">
                      {totalQuantity}
                    </span>
                  )}
                </Link>

                {loading && !isAuthPage ? (
                  <div className="flex items-center space-x-2 bg-stone-100/50 px-3 py-1.5 rounded-lg border border-stone-200/30">
                    <div className="animate-spin rounded-full h-3 w-3 border-2 border-amber-800 border-t-transparent"></div>
                    <span className="text-[11px] font-medium text-stone-400">
                      Loading...
                    </span>
                  </div>
                ) : isAuthenticated && user ? (
                  /* Profile Session User Core Info UI Elements */
                  <div className="flex items-center space-x-4 pl-4 border-l border-stone-200/60">
                    <div className="text-right hidden xl:block">
                      <div className="text-xs font-semibold text-stone-900 tracking-wide">
                        {user.name}
                      </div>
                      <div className="text-[9px] text-amber-700 font-bold uppercase tracking-widest mt-0.5">
                        {user.role}
                      </div>
                    </div>

                    <div className="relative group">
                      <div className="h-9 w-9 rounded-full bg-stone-900 p-[1px] cursor-pointer transition-transform duration-200 hover:scale-105 shadow-sm">
                        <div className="bg-[#FCFBF7] rounded-full h-full w-full flex items-center justify-center font-medium text-stone-900 text-xs">
                          {user.name?.charAt(0).toUpperCase()}
                        </div>
                      </div>

                      {/* Luxury Floating Overlay Context Dropdown Menu */}
                      <div className="absolute right-0 mt-3 w-48 bg-[#FCFBF7] border border-stone-200/50 rounded-xl shadow-[0_15px_35px_rgba(0,0,0,0.05)] py-1 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform scale-95 group-hover:scale-100 origin-top-right">
                        <Link
                          to={
                            user.role === "admin"
                              ? "/admin-dashboard"
                              : user.role === "agent"
                                ? "/agent-dashboard"
                                : "/profile"
                          }
                          className="block px-4 py-2 text-xs font-medium text-stone-600 hover:bg-stone-50 hover:text-stone-900 transition"
                        >
                          {user.role === "admin"
                            ? "Admin Profile"
                            : user.role === "agent"
                              ? "Agent Profile"
                              : "Profile"}
                        </Link>

                        {user.role === "user" && (
                          <Link
                            to="/orders"
                            className="block px-4 py-2 text-xs font-medium text-stone-600 hover:bg-stone-50 hover:text-stone-900 transition"
                          >
                            Orders
                          </Link>
                        )}

                        <div className="border-t border-stone-100 my-1"></div>

                        <button
                          onClick={logout}
                          className="block w-full text-left px-4 py-2 text-xs font-semibold text-red-600 hover:bg-red-50/40 transition cursor-pointer"
                        >
                          Logout
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Premium Structural Gatekeeping Triggers (Login/Signup) */
                  <div className="flex items-center space-x-4">
                    <Link
                      to="/login"
                      className={`text-xs font-semibold tracking-wider uppercase transition-colors duration-200 ${
                        isActive("/login")
                          ? "text-amber-800"
                          : "text-stone-600 hover:text-stone-900"
                      }`}
                    >
                      Login
                    </Link>
                    <Link
                      to="/signup"
                      className={`px-5 py-2.5 text-xs font-semibold tracking-wider uppercase rounded-lg border transition-all duration-300 shadow-sm ${
                        isActive("/signup")
                          ? "bg-stone-900 text-white border-stone-900"
                          : "bg-amber-800 text-white border-amber-800 hover:bg-amber-900 hover:border-amber-900 hover:shadow-md"
                      }`}
                    >
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>
            </div>
            {/* 📱 MOBILE NAVIGATION BAR ICON BUTTON CONTAINER */}
            <div className="md:hidden flex items-center">
              <button
                onClick={toggleMenu}
                className="inline-flex items-center justify-center p-2 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-100 focus:outline-none transition-colors duration-200"
                aria-label="Toggle menu"
              >
                <svg
                  className={`${isMenuOpen ? "hidden" : "block"} h-6 w-6`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
                <svg
                  className={`${isMenuOpen ? "block" : "hidden"} h-6 w-6`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`${
          isMenuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        } md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-[#FCFBF7]/98 backdrop-blur-md border-b border-stone-200/40`}
      >
        <div className="px-4 pt-3 pb-4 space-y-1">
          {[
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: "Cart", path: "/cart" },
            { name: "About", path: "/about" },
            { name: "Contact", path: "/contact" },
            { name: "Profile", path: "/profile" },
            { name: "Orders", path: "/orders" },
            { name: "Wishlist", path: "/wishlist" },
          ].map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`block px-4 py-2.5 rounded-xl text-[14px] font-medium tracking-wide uppercase transition-colors duration-200 ${
                isActive(item.path)
                  ? "text-amber-800 bg-amber-50/60 font-semibold"
                  : "text-stone-600 hover:text-stone-900 hover:bg-stone-100/60"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="pt-4 pb-5 border-t border-stone-200/60">
          <div className="flex flex-col px-6 space-y-3">
            {loading && !isAuthPage ? (
              // Elegant minimal loading state
              <div className="flex items-center justify-center py-2 space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-amber-800 border-t-transparent"></div>
                <span className="text-xs font-medium text-stone-400">
                  Loading profile...
                </span>
              </div>
            ) : isAuthenticated && user ? (
              // Premium User Session Branding
              <>
                <div className="px-4 py-2 bg-stone-50 rounded-xl border border-stone-100">
                  <div className="text-xs text-amber-700 font-bold uppercase tracking-widest">
                    {user.role}
                  </div>
                  <div className="text-sm font-semibold text-stone-900 mt-0.5">
                    {user.name}
                  </div>
                </div>
                <Link
                  to="/profile"
                  className={`block px-4 py-2.5 rounded-xl text-[14px] font-medium tracking-wide uppercase transition-colors duration-200 ${
                    isActive("/profile")
                      ? "text-amber-800 bg-amber-50/60 font-semibold"
                      : "text-stone-600 hover:text-stone-900 hover:bg-stone-100/60"
                  }`}
                >
                  Profile
                </Link>
                <Link
                  to="/orders"
                  className={`block px-4 py-2.5 rounded-xl text-[14px] font-medium tracking-wide uppercase transition-colors duration-200 ${
                    isActive("/orders")
                      ? "text-amber-800 bg-amber-50/60 font-semibold"
                      : "text-stone-600 hover:text-stone-900 hover:bg-stone-100/60"
                  }`}
                >
                  Orders
                </Link>
                <button
                  onClick={logout}
                  className="block w-full text-left px-4 py-2.5 rounded-xl text-[14px] font-semibold tracking-wide uppercase text-red-700 hover:bg-red-50/40 transition-colors duration-200 cursor-pointer"
                >
                  Logout
                </button>
              </>
            ) : (
              // High-End Auth Buttons for Mobile
              <div className="space-y-2 pt-2">
                <Link
                  to="/login"
                  className={`block w-full py-2.5 text-center text-xs font-bold tracking-wider uppercase rounded-xl border transition-all duration-200 ${
                    isActive("/login")
                      ? "text-amber-800 bg-amber-50/80 border-amber-200/40"
                      : "text-stone-700 border-stone-200 hover:bg-stone-50"
                  }`}
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className={`block w-full py-3 text-center text-xs font-bold tracking-wider uppercase rounded-xl transition-all duration-300 shadow-sm ${
                    isActive("/signup")
                      ? "bg-stone-900 text-white"
                      : "bg-amber-800 text-white hover:bg-amber-900"
                  }`}
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
