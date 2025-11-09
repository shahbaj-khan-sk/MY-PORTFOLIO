import React, { useState, useEffect, useRef } from "react";
import {
  FaWhatsapp,
  FaEnvelope,
  FaPhoneAlt,
  FaLinkedin,
  FaInstagram,
  FaFacebook,
  FaDownload,
} from "react-icons/fa";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", message: "" });
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const phoneNumber = "918299378975";
  const emailAddress = "shahbajkhan1354543@gmail.com";
  const linkedinUrl = "https://www.linkedin.com/in/shahbaj-khan-440044323";
  const instagramUrl = "https://www.instagram.com/shahbaj830";
  const facebookUrl = "https://www.facebook.com/shahbaj.khan.348188";
  const resumeFile = "/resume.pdf";

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Hello, my name is ${formData.name}. Message: ${formData.message}`;
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedText}`, "_blank");
  };

  const contacts = [
    { icon: FaWhatsapp, text: "WhatsApp", color: "bg-green-500", hover: "hover:bg-green-600", link: `https://wa.me/${phoneNumber}` },
    { icon: FaEnvelope, text: "Gmail", color: "bg-red-500", hover: "hover:bg-red-600", link: `mailto:${emailAddress}` },
    { icon: FaPhoneAlt, text: "Call Me", color: "bg-sky-600", hover: "hover:bg-sky-700", link: `tel:${phoneNumber}` },
    { icon: FaLinkedin, text: "LinkedIn", color: "bg-blue-700", hover: "hover:bg-blue-800", link: linkedinUrl },
    { icon: FaInstagram, text: "Instagram", color: "bg-pink-500", hover: "hover:bg-pink-600", link: instagramUrl },
    { icon: FaFacebook, text: "Facebook", color: "bg-blue-600", hover: "hover:bg-blue-700", link: facebookUrl },
    { icon: FaDownload, text: "Resume", color: "bg-gray-800", hover: "hover:bg-gray-900", link: resumeFile, download: true },
  ];

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={`py-20 px-6 transition-all duration-700 transform ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      } bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden`}
    >
      {/* Floating gradient circles */}
      <div className="absolute w-72 h-72 bg-purple-200 rounded-full opacity-20 animate-float -top-16 -left-16"></div>
      <div className="absolute w-96 h-96 bg-sky-200 rounded-full opacity-20 animate-float-slow -bottom-32 -right-24"></div>

      <h2 className="text-4xl font-extrabold mb-12 text-center text-gray-800 relative inline-block">
        Contact Me
        <span className="absolute left-1/2 -bottom-3 w-24 h-1 bg-gradient-to-r from-sky-500 to-purple-500 rounded-full -translate-x-1/2"></span>
      </h2>

      {/* Contact Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-16 justify-items-center">
        {contacts.map((c, idx) => {
          const Icon = c.icon;
          return (
            <a
              key={idx}
              href={c.link}
              {...(c.download ? { download: true } : {})}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-3 px-6 py-3 rounded-full shadow-lg ${c.color} text-white font-medium transform transition duration-300 hover:-translate-y-1 hover:scale-105 ${c.hover} hover:shadow-2xl animate-hoverPulse`}
            >
              <Icon className="text-xl" />
              {c.text}
            </a>
          );
        })}
      </div>

      {/* Contact Form */}
      <div className="flex justify-center">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-lg bg-white rounded-3xl p-8 shadow-2xl border-2 border-transparent relative overflow-hidden"
        >
          {/* Gradient border glow */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-sky-500 via-purple-500 to-pink-500 blur opacity-30 -z-10 animate-glow"></div>

          <h3 className="text-2xl font-bold mb-6 text-gray-800 text-center">
            Send Me a Message
          </h3>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            onChange={handleChange}
            required
            className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-400 focus:outline-none transition mb-4 shadow-sm hover:shadow-md"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            onChange={handleChange}
            required
            className="w-full p-4 border border-gray-300 rounded-xl h-40 focus:ring-2 focus:ring-sky-400 focus:outline-none transition mb-6 shadow-sm hover:shadow-md"
          ></textarea>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-xl font-semibold text-lg hover:scale-105 hover:shadow-xl transition transform animate-bounceButton"
          >
            Send on WhatsApp
          </button>
        </form>
      </div>

      {/* Extra Animations */}
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-15px); }
          }
          .animate-float { animation: float 6s ease-in-out infinite; }

          @keyframes float-slow {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-25px); }
          }
          .animate-float-slow { animation: float-slow 10s ease-in-out infinite; }

          @keyframes glow {
            0%, 100% { opacity: 0.2; transform: scale(1); }
            50% { opacity: 0.4; transform: scale(1.05); }
          }
          .animate-glow { animation: glow 4s ease-in-out infinite; }

          @keyframes bounceButton {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-5px); }
          }
          .animate-bounceButton { animation: bounceButton 2s ease-in-out infinite; }

          @keyframes hoverPulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
          }
          .animate-hoverPulse { animation: hoverPulse 3s ease-in-out infinite; }
        `}
      </style>
    </section>
  );
}
