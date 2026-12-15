import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Download, ArrowRight } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import profileImage from '../assets/WhatsApp Image 2025-05-30 at 12.15.53_18082a4e.jpg';

const Hero = ({ darkMode, scrollToSection }) => {
  const socialLinks = [
    { icon: FaGithub, url: 'https://github.com/GermainGihozo', label: 'GitHub' },
    { icon: FaLinkedin, url: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Mail, url: 'mailto:gihozondahayogermain@gmail.com', label: 'Email' },
  ];

  return (
    <section
      id="home"
      className={`min-h-screen flex items-center justify-center px-6 md:px-16 py-20 ${darkMode ? 'bg-stone-950' : 'bg-stone-50'}`}
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 order-2 lg:order-1"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <p className={`text-lg font-medium ${darkMode ? 'text-emerald-400' : 'text-emerald-600'} mb-4`}>
                Hello, I'm
              </p>
              <h1 className={`text-4xl md:text-5xl lg:text-6xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-stone-900'}`}>
                IGIHOZO NDAHAYO
                <br />
                <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                  GERMAIN
                </span>
              </h1>
              <h2 className={`text-xl md:text-2xl lg:text-3xl font-semibold mb-6 ${darkMode ? 'text-stone-300' : 'text-stone-700'}`}>
                Software Developer | IT Professional | Technology Enthusiast
              </h2>
              <p className={`text-base md:text-lg leading-relaxed ${darkMode ? 'text-stone-400' : 'text-stone-600'} max-w-xl`}>
                Building technology that solves real problems. Passionate about creating practical digital solutions, 
                developing intelligent systems, and leveraging technology to make a meaningful impact.
              </p>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex items-center space-x-4"
            >
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 ${
                    darkMode
                      ? 'bg-stone-800 hover:bg-emerald-900/30 text-stone-400 hover:text-emerald-400'
                      : 'bg-white hover:bg-emerald-50 text-stone-600 hover:text-emerald-600 shadow-md hover:shadow-lg'
                  }`}
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <button
                onClick={() => scrollToSection('projects')}
                className="group px-8 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white rounded-full font-medium text-base transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
              >
                <span>Explore My Work</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="https://drive.google.com/file/d/1GVQeo-TlJR7_rmmnknLGKfRmIACwzk2j/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className={`px-8 py-3.5 rounded-full font-medium text-base transition-all duration-300 flex items-center justify-center space-x-2 ${
                  darkMode
                    ? 'border-2 border-emerald-400 text-emerald-400 hover:bg-emerald-900/20'
                    : 'border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50 shadow-md hover:shadow-lg'
                }`}
              >
                <Download size={18} />
                <span>Download CV</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex justify-center order-1 lg:order-2"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full blur-2xl opacity-20 animate-pulse" />
              <div className={`relative w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden shadow-2xl ring-4 ${darkMode ? 'ring-stone-800' : 'ring-white'}`}>
                <img
                  src={profileImage}
                  alt="IGIHOZO Ndahayo Germain"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative Elements */}
              <div className={`absolute -bottom-4 -right-4 px-6 py-3 rounded-2xl shadow-xl backdrop-blur-sm ${darkMode ? 'bg-stone-800/90' : 'bg-white/90'}`}>
                <p className={`text-sm font-medium ${darkMode ? 'text-stone-300' : 'text-stone-700'}`}>
                  Based in
                </p>
                <p className="text-lg font-bold bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                  Rwanda 🇷🇼
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
