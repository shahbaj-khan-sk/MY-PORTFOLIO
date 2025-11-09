import React, { useState, useEffect } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Detect scroll for shadow / background change
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md transition-all duration-500 ${
        scrolled
          ? "bg-gradient-to-r from-sky-200/80 via-purple-200/70 to-pink-200/70 shadow-lg"
          : "bg-gradient-to-r from-white/30 via-sky-50/30 to-purple-50/30 shadow-md"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <h1 className="text-2xl font-extrabold bg-gradient-to-r from-sky-500 to-purple-500 bg-clip-text text-transparent transform transition-transform duration-500 hover:scale-105 hover:rotate-1">
          MyPortfolio
        </h1>

        {/* Desktop Menu */}
        <div className="hidden sm:flex space-x-8 text-gray-700 font-medium">
          {["home", "projects", "about", "contact"].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className="relative group text-gray-700 transition-colors duration-300 hover:text-sky-600"
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-sky-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <div className="sm:hidden flex items-center">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-gray-700 focus:outline-none transition-transform duration-300 hover:scale-110"
          >
            {menuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 8h16M4 16h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu with smooth fade-in */}
      <div
        className={`sm:hidden transition-all duration-500 ease-in-out overflow-hidden ${
          menuOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        } bg-gradient-to-r from-white/40 via-sky-50/30 to-purple-50/30 backdrop-blur-md shadow-md px-6`}
      >
        {["home", "projects", "about", "contact"].map((item) => (
          <a
            key={item}
            href={`#${item}`}
            className="block py-3 text-gray-700 font-medium hover:text-sky-600 transition-colors duration-300"
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </a>
        ))}
      </div>
    </nav>
  );
}
