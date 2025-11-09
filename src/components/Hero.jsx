import React, { useEffect, useState } from "react";

export default function Hero() {
  const [offsetY, setOffsetY] = useState(0);

  // ✅ Smooth scroll listener
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setOffsetY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ Skills array (fixed image paths)
  const skills = [
    { src: "/Images/download (3).png", alt: "React" },
    { src: "/Images/download (4).jpg", alt: "Tailwind" },
    { src: "/Images/download (4).png", alt: "Node.js" },
    { src: "/Images/images.png", alt: "Express.js" },
    { src: "/Images/5f00ec6e90e1c6c7368638f3995d9000.jpg", alt: "JS" },
    { src: "/Images/download (3).jpg", alt: "HTML" },
    { src: "/Images/download (2).png", alt: "CSS" },
  ];

  const radius = 150;

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center px-6 bg-gradient-to-br from-sky-50 via-white to-purple-50 overflow-hidden"
    >
      {/* 🌈 Background Circles */}
      <div className="absolute inset-0">
        <div
          className="absolute w-96 h-96 border-4 border-sky-200 rounded-full animate-spin-slow opacity-20"
          style={{ top: "-50px", left: "-50px", transform: `translateY(${offsetY * 0.1}px)` }}
        />
        <div
          className="absolute w-72 h-72 border-4 border-purple-300 rounded-full animate-spin-slow-reverse opacity-25"
          style={{ bottom: "-60px", right: "-60px", transform: `translateY(${offsetY * 0.15}px)` }}
        />
        <div
          className="absolute w-56 h-56 border-4 border-pink-200 rounded-full animate-float opacity-20"
          style={{ top: "30%", left: "50%", transform: `translateY(${offsetY * 0.05}px)` }}
        />
      </div>

      {/* 🌟 Main Container */}
      <div className="relative z-10 flex flex-col-reverse lg:flex-row items-center justify-center gap-12 w-full max-w-6xl mx-auto">
        
        {/* 👤 Profile Section */}
        <div className="relative w-72 h-72 lg:w-80 lg:h-80 flex-shrink-0 group">
          <div className="absolute inset-0 rounded-full border-4 border-sky-500 animate-pulse-glow"></div>
          
          {/* Profile image */}
          <div className="relative w-full h-full rounded-full overflow-hidden shadow-2xl">
            <img
              src="/Images/download (2).jpg"
              alt="Profile"
              className="w-full h-full object-contain transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-3"
              style={{ transform: `translateY(${offsetY * 0.1}px)` }}
            />
          </div>

          {/* 🌀 Orbiting Skills (Now Rounded) */}
          {skills.map((skill, index) => {
            const angle = (index / skills.length) * 2 * Math.PI;
            const x = radius * Math.cos(angle);
            const y = radius * Math.sin(angle);
            return (
              <div
                key={index}
                className="absolute flex justify-center items-center rounded-full bg-white/40 backdrop-blur-sm border border-white/60 shadow-md hover:scale-110 transition-transform duration-500"
                style={{
                  width: "60px",
                  height: "60px",
                  top: "50%",
                  left: "50%",
                  transform: `translate(${x}px, ${y}px)`,
                }}
              >
                <img
                  src={skill.src}
                  alt={skill.alt}
                  className="w-full h-full object-cover rounded-full pointer-events-none"
                />
              </div>
            );
          })}
        </div>

        {/* 📝 Text Content */}
        <div className="text-center lg:text-left max-w-lg relative">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 animate-slide-up flex flex-wrap items-center justify-center lg:justify-start gap-2 relative">
            <span className="text-red-500 relative overflow-hidden inline-block">
              <span className="animate-typewriter inline-block">Hi,</span>
            </span>
            <span className="text-red-500 relative overflow-hidden inline-block">
              <span className="animate-typewriter animate-delay-1 inline-block">I'm</span>
            </span>
            <span className="relative inline-block ml-2">
              <span className="bg-gradient-to-r from-sky-500 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient-text float-name relative z-10">
                Shahbaj Khan
              </span>
              <span className="absolute top-0 left-0 w-full h-full pointer-events-none">
                {[...Array(6)].map((_, i) => (
                  <span
                    key={i}
                    className="absolute w-2 h-2 bg-white rounded-full opacity-80 animate-sparkle"
                    style={{
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 2}s`,
                    }}
                  ></span>
                ))}
              </span>
            </span>
          </h1>

          <p className="text-gray-700 text-lg mb-6 relative animate-fade-float-gradient">
            Full Stack Developer | MERN Stack Enthusiast | Crafting Modern Web Experiences
          </p>

          <a
            href="#projects"
            className="px-8 py-3 bg-gradient-to-r from-sky-600 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-500 inline-block animate-fade-in-delayed"
          >
            View My Work
          </a>
        </div>
      </div>

      {/* ✨ Extra Animations */}
      <style>
        {`
          @keyframes gradient-text {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          .animate-gradient-text {
            background-size: 200% 200%;
            animation: gradient-text 4s ease infinite;
          }

          @keyframes typewriter {
            0% { width: 0; opacity: 0; }
            50% { opacity: 1; }
            100% { width: 100%; opacity: 1; }
          }
          .animate-typewriter {
            display: inline-block;
            overflow: hidden;
            white-space: nowrap;
            animation: typewriter 1s steps(10) forwards;
          }
          .animate-delay-1 { animation-delay: 0.5s; }

          @keyframes sparkle {
            0%, 100% { transform: translateY(0) scale(1); opacity: 0.8; }
            50% { transform: translateY(-10px) scale(1.3); opacity: 1; }
          }
          .animate-sparkle {
            animation: sparkle 2s infinite ease-in-out;
          }

          @keyframes floatName {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-5px); }
          }
          .float-name {
            display: inline-block;
            animation: floatName 3s ease-in-out infinite;
          }

          @keyframes fadeFloat {
            0% { opacity: 0; transform: translateY(20px); }
            50% { opacity: 1; transform: translateY(-5px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-float-gradient {
            position: relative;
            animation: fadeFloat 2.5s ease forwards;
          }

          @keyframes shimmer {
            0% { background-position: -200% 0; }
            100% { background-position: 200% 0; }
          }
          .animate-fade-float-gradient::after {
            content: '';
            position: absolute;
            top: 0; left: 0; width: 100%; height: 100%;
            background: linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.2) 50%, rgba(255,255,255,0) 100%);
            background-size: 200% 100%;
            animation: shimmer 2s infinite;
            pointer-events: none;
          }

          /* Slow spin animations */
          @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          .animate-spin-slow {
            animation: spin-slow 40s linear infinite;
          }
          @keyframes spin-slow-reverse {
            from { transform: rotate(360deg); }
            to { transform: rotate(0deg); }
          }
          .animate-spin-slow-reverse {
            animation: spin-slow-reverse 50s linear infinite;
          }

          @keyframes pulse-glow {
            0%, 100% { box-shadow: 0 0 20px rgba(56, 189, 248, 0.4); }
            50% { box-shadow: 0 0 40px rgba(56, 189, 248, 0.8); }
          }
          .animate-pulse-glow {
            animation: pulse-glow 3s ease-in-out infinite;
          }

          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
          .animate-float {
            animation: float 6s ease-in-out infinite;
          }
        `}
      </style>
    </section>
  );
}
