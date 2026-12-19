import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Download, ArrowRight, Sparkles, Code, Coffee } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import profileImage from '../assets/WhatsApp Image 2025-05-30 at 12.15.53_18082a4e.jpg';

const Hero = ({ darkMode, scrollToSection }) => {
  const [currentRole, setCurrentRole] = useState(0);
  const roles = ['software', 'web apps', 'mobile apps', 'AI solutions', 'blockchain'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const socialLinks = [
    { icon: FaGithub, url: 'https://github.com/GermainGihozo', label: 'GitHub' },
    { icon: Mail, url: 'mailto:gihozondahayogermain@gmail.com', label: 'Email' },
  ];

  return (
    <section
      id="home"
      className={`min-h-screen flex items-center justify-center px-6 md:px-16 py-20 relative overflow-hidden ${darkMode ? 'bg-stone-950' : 'bg-stone-50'}`}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse delay-700" />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 order-2 lg:order-1"
          >
            {/* Greeting Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500/20 to-teal-500/20 backdrop-blur-sm"
            >
              <Sparkles size={16} className="text-emerald-400" />
              <span className={`text-sm font-medium ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>
                Hey there, I'm Germain!
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-3"
            >
              <h1 className={`text-4xl md:text-5xl lg:text-6xl font-bold leading-tight ${darkMode ? 'text-white' : 'text-stone-900'}`}>
                I'm building{' '}
                <motion.span
                  key={currentRole}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="inline-block px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-2xl"
                >
                  {roles[currentRole]}
                </motion.span>
                <br />
                <span className={darkMode ? 'text-stone-300' : 'text-stone-700'}>
                  that people{' '}
                  <span className="relative inline-block">
                    <span className="relative z-10">actually use</span>
                    <svg
                      className="absolute left-0 bottom-0 w-full"
                      height="12"
                      viewBox="0 0 200 12"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M0 10 Q50 0, 100 10 T200 10"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        className="text-emerald-500"
                      />
                    </svg>
                  </span>
                </span>
              </h1>
              
              <p className={`text-lg md:text-xl leading-relaxed ${darkMode ? 'text-stone-400' : 'text-stone-600'} max-w-2xl`}>
                Trainer and full-stack developer from Rwanda, passionate about teaching emerging technologies and 
                turning ideas into real-world solutions using modern tech.
              </p>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <div className={`flex items-center space-x-2 px-4 py-2 rounded-xl ${darkMode ? 'bg-stone-900/50' : 'bg-white/80'} backdrop-blur-sm`}>
                <Code size={20} className="text-emerald-500" />
                <div>
                  <p className={`text-xs ${darkMode ? 'text-stone-500' : 'text-stone-500'}`}>Working on</p>
                  <p className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-stone-900'}`}>11+ Projects</p>
                </div>
              </div>
              <div className={`flex items-center space-x-2 px-4 py-2 rounded-xl ${darkMode ? 'bg-stone-900/50' : 'bg-white/80'} backdrop-blur-sm`}>
                <Coffee size={20} className="text-emerald-500" />
                <div>
                  <p className={`text-xs ${darkMode ? 'text-stone-500' : 'text-stone-500'}`}>Experience</p>
                  <p className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-stone-900'}`}>2+ Years</p>
                </div>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <button
                onClick={() => scrollToSection('projects')}
                className="group px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white rounded-2xl font-semibold text-base transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 flex items-center justify-center space-x-2"
              >
                <span>See my work</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="https://drive.google.com/file/d/1GVQeo-TlJR7_rmmnknLGKfRmIACwzk2j/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className={`px-8 py-4 rounded-2xl font-semibold text-base transition-all duration-300 flex items-center justify-center space-x-2 hover:scale-105 ${
                  darkMode
                    ? 'bg-stone-900/50 hover:bg-stone-800 text-white backdrop-blur-sm'
                    : 'bg-white hover:bg-stone-50 text-stone-900 shadow-lg hover:shadow-xl'
                }`}
              >
                <Download size={18} />
                <span>Grab my CV</span>
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="flex items-center space-x-3 pt-2"
            >
              <span className={`text-sm ${darkMode ? 'text-stone-500' : 'text-stone-500'}`}>Find me on:</span>
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 ${
                    darkMode
                      ? 'bg-stone-900/50 hover:bg-emerald-900/30 text-stone-400 hover:text-emerald-400'
                      : 'bg-white hover:bg-emerald-50 text-stone-600 hover:text-emerald-600 shadow-md hover:shadow-lg'
                  }`}
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Profile Image Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex justify-center order-1 lg:order-2 relative"
          >
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl blur-3xl opacity-30 animate-pulse" />
              
              {/* Main Image Container */}
              <div className={`relative w-64 h-64 md:w-72 md:h-72 lg:w-[380px] lg:h-[380px] rounded-3xl overflow-hidden shadow-2xl ${darkMode ? 'ring-4 ring-stone-900' : 'ring-4 ring-white'}`}>
                <img
                  src={profileImage}
                  alt="IGIHOZO Ndahayo Germain"
                  className="w-full h-full object-cover"
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 via-transparent to-transparent" />
              </div>

              {/* Status Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
                className={`absolute -bottom-4 left-1/2 transform -translate-x-1/2 px-6 py-3 rounded-2xl shadow-2xl backdrop-blur-md ${darkMode ? 'bg-stone-900/90' : 'bg-white/95'}`}
              >
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse" />
                    <div className="absolute inset-0 w-3 h-3 bg-emerald-500 rounded-full animate-ping" />
                  </div>
                  <div>
                    <p className={`text-xs font-medium ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                      Available for work
                    </p>
                    <p className="text-sm font-bold bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                      Based in Rwanda
                    </p>
                  </div>
                </div>
              </motion.div>


            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
