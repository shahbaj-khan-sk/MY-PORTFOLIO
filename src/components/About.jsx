import React, { useEffect, useState } from "react";

export default function About() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById("about");
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight - 150) setVisible(true);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="about"
      className="relative min-h-screen py-24 px-6 text-center overflow-hidden
                 bg-gradient-to-br from-white via-sky-50 to-purple-100
                 flex flex-col justify-center items-center transition-all duration-700"
    >
      {/* Background glowing orbs */}
      <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-sky-300/30 blur-[120px] rounded-full animate-pulse-glow"></div>
      <div className="absolute bottom-10 right-20 w-[400px] h-[400px] bg-purple-300/30 blur-[100px] rounded-full animate-float-slow"></div>
      <div className="absolute top-1/3 right-1/3 w-[300px] h-[300px] bg-pink-300/20 blur-[90px] rounded-full animate-float"></div>

      {/* Corner Tags */}
      <div className="absolute top-8 left-8 text-sm sm:text-base font-semibold tracking-widest text-gray-400 opacity-70 rotate-[-15deg]">
        <span className="bg-gradient-to-r from-sky-500 to-purple-500 bg-clip-text text-transparent">
          #CodeWithPassion
        </span>
      </div>
      <div className="absolute bottom-8 right-8 text-sm sm:text-base font-semibold tracking-widest text-gray-400 opacity-70 rotate-[12deg]">
        <span className="bg-gradient-to-r from-purple-500 to-sky-400 bg-clip-text text-transparent">
          #NeverStopBuilding
        </span>
      </div>

      {/* Transparent Glassmorphic Card */}
      <div
        className={`relative z-10 max-w-3xl w-full p-10 sm:p-14 rounded-2xl
                    backdrop-blur-xl bg-white/10 border border-white/20 shadow-lg
                    transition-all duration-1000 ease-out hover:bg-white/20 hover:shadow-sky-200/50
                    ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <h2 className="text-4xl sm:text-5xl font-extrabold mb-6 bg-gradient-to-r from-sky-600 to-purple-600 bg-clip-text text-transparent">
          About Me
        </h2>
        <p className="text-gray-700 text-lg sm:text-xl leading-relaxed italic">
          <b>
            I'm a creative web developer driven by innovation and curiosity.
            I specialize in building sleek, responsive, high-performance web
            applications using <span className="text-sky-600">React</span>,{" "}
            <span className="text-purple-600">Tailwind CSS</span>,{" "}
            <span className="text-sky-500">Node.js</span>, and{" "}
            <span className="text-gray-700 font-semibold">Express.js</span>.
          </b>
          <br />
          <br />
          <span className="text-gray-600">
            I love combining clean design with intuitive interactions —
            transforming complex ideas into engaging digital experiences.
          </span>
        </p>
        <div className="mt-10 w-28 h-1 bg-gradient-to-r from-sky-400 to-purple-500 mx-auto rounded-full animate-gradient-x"></div>
      </div>

      {/* Floating Transparent PNG behind card */}
      <img
        src="/Images/transparent-effect.png"
        alt="floating effect"
        className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-48 opacity-40 animate-float-slow pointer-events-none z-0"
      />
    </section>
  );
}
