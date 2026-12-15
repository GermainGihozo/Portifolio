import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Navigation = ({ activeSection, scrollToSection, darkMode, toggleTheme }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' },
  ];

  const socialLinks = [
    { icon: FaGithub, url: 'https://github.com/GermainGihozo', label: 'GitHub' },
    { icon: FaLinkedin, url: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Mail, url: 'mailto:gihozondahayogermain@gmail.com', label: 'Email' },
  ];

  const handleNavClick = (sectionId) => {
    scrollToSection(sectionId);
    setIsMobileMenuOpen(false);
  };

  // Desktop Sidebar
  if (!isMobile) {
    return (
      <nav className={`fixed left-0 top-0 bottom-0 w-72 z-50 ${darkMode ? 'bg-stone-900 border-stone-800' : 'bg-white border-stone-200'} border-r shadow-xl flex flex-col py-8 px-6`}>
        <div className="flex flex-col h-full justify-between">
          {/* Logo and Brand */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-12"
            >
              <div className="flex items-center space-x-3 mb-2">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center font-bold text-white text-lg shadow-lg">
                  GN
                </div>
                <div>
                  <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-stone-900'}`}>
                    Germain Igihozo
                  </h3>
                  <p className={`text-xs ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                    Software Developer
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Navigation Items */}
            <div className="space-y-2">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 5 }}
                  className={`w-full text-left py-3 px-4 rounded-lg flex items-center transition-all duration-200 ${
                    activeSection === item.id
                      ? darkMode
                        ? 'bg-emerald-900/30 text-emerald-400'
                        : 'bg-emerald-50 text-emerald-600'
                      : darkMode
                      ? 'text-stone-300 hover:bg-stone-800'
                      : 'text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full mr-3 transition-all duration-200 ${
                      activeSection === item.id
                        ? darkMode
                          ? 'bg-emerald-400'
                          : 'bg-emerald-600'
                        : 'bg-transparent'
                    }`}
                  ></span>
                  <span className="font-medium">{item.label}</span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Theme Toggle and Social Links */}
          <div className="space-y-4">
            <button
              onClick={toggleTheme}
              className={`w-full py-3 px-4 rounded-lg flex items-center justify-center space-x-2 transition-colors ${
                darkMode
                  ? 'bg-stone-800 text-stone-300 hover:bg-stone-700'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              <span className="text-sm font-medium">
                {darkMode ? 'Light Mode' : 'Dark Mode'}
              </span>
            </button>

            <div className="flex justify-center space-x-3 pt-2">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                    darkMode
                      ? 'bg-stone-800 hover:bg-emerald-900/30 text-stone-400 hover:text-emerald-400'
                      : 'bg-stone-100 hover:bg-emerald-50 text-stone-600 hover:text-emerald-600'
                  }`}
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </nav>
    );
  }

  // Mobile Navigation
  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 ${darkMode ? 'bg-stone-900 border-stone-800' : 'bg-white border-stone-200'} border-b shadow-lg`}>
        <div className="px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center font-bold text-white shadow-lg">
                GN
              </div>
              <div>
                <h3 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-stone-900'}`}>
                  Germain Igihozo
                </h3>
                <p className={`text-xs ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                  Software Developer
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-lg ${darkMode ? 'bg-stone-800 text-stone-300' : 'bg-stone-100 text-stone-700'}`}
                aria-label="Toggle theme"
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`p-2 rounded-lg ${darkMode ? 'bg-stone-800 text-stone-300' : 'bg-stone-100 text-stone-700'}`}
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className={`absolute right-0 top-0 bottom-0 w-80 max-w-[85vw] ${darkMode ? 'bg-stone-900' : 'bg-white'} shadow-2xl p-6 overflow-y-auto`}
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-stone-900'}`}>
                  Menu
                </h3>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`p-2 rounded-lg ${darkMode ? 'bg-stone-800 text-stone-300' : 'bg-stone-100 text-stone-700'}`}
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-2 mb-8">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left py-3 px-4 rounded-lg flex items-center transition-all ${
                      activeSection === item.id
                        ? darkMode
                          ? 'bg-emerald-900/30 text-emerald-400'
                          : 'bg-emerald-50 text-emerald-600'
                        : darkMode
                        ? 'text-stone-300 hover:bg-stone-800'
                        : 'text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full mr-3 ${
                        activeSection === item.id
                          ? darkMode
                            ? 'bg-emerald-400'
                            : 'bg-emerald-600'
                          : 'bg-transparent'
                      }`}
                    ></span>
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="flex justify-center space-x-4 pt-6 border-t border-stone-700">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                      darkMode
                        ? 'bg-stone-800 text-stone-400 hover:text-emerald-400'
                        : 'bg-stone-100 text-stone-600 hover:text-emerald-600'
                    }`}
                    aria-label={social.label}
                  >
                    <social.icon size={20} />
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
