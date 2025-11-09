import React, { useEffect, useRef, useState } from "react";

const projects = [
  {
    title: "Project Portfolio Website",
    desc: "Using React and Tailwind CSS.",
    image: "/Images/download (1).jpg",
    link: "https://project-portfolio-sk.netlify.app/",
  },
  {
    title: "REST COUNTRIES API",
    desc: "Using React and Tailwind CSS.",
    image: "/Images/download.png",
    link: "https://rest-countries-api-sk.netlify.app/",
  },
  {
    title: "Food Delivery",
    desc: "Online store built with MERN stack and Stripe payments.",
    image: "/Images/download.jpg",
    link: "https://food-delivery-sk.netlify.app/",
  },
  {
    title: "Rozar Pay",
    desc: "Using HTML, CSS, and JavaScript.",
    image: "/Images/download (1).png",
    link: "https://rozar-pay-sk.netlify.app/",
  },
];

export default function Projects() {
  const sectionRef = useRef(null);
  const [visibleCards, setVisibleCards] = useState([]);

  // Fade-in on scroll using Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.dataset.index);
            setVisibleCards((prev) => [...prev, index]);
          }
        });
      },
      { threshold: 0.2 }
    );

    sectionRef.current.querySelectorAll(".project-card").forEach((card) => {
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="py-20 px-6 bg-gray-50" ref={sectionRef}>
      <h2 className="text-4xl font-extrabold text-center mb-12 text-gray-800 relative inline-block">
        My Projects
        <span className="absolute left-1/2 -bottom-3 w-32 h-1 rounded-full bg-gradient-to-r from-sky-500 to-purple-500 -translate-x-1/2"></span>
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((p, i) => (
          <div
            key={i}
            data-index={i}
            className={`project-card bg-white rounded-3xl shadow-md overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-xl ${
              visibleCards.includes(i)
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <div className="relative overflow-hidden group">
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-64 object-cover rounded-t-3xl transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {p.title}
              </h3>
              <p className="text-gray-600 mb-4">{p.desc}</p>
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-4 py-2 bg-gradient-to-r from-sky-500 to-purple-500 text-white rounded-full font-medium hover:from-purple-500 hover:to-sky-500 transition"
              >
                View Project
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
