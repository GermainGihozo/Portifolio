import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Mail, Phone } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Footer = ({ darkMode, scrollToSection }) => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'Experience', id: 'experience' },
    { label: 'Services', id: 'services' },
    { label: 'Contact', id: 'contact' },
  ];

  const socialLinks = [
    {
      icon: FaGithub,
      label: 'GitHub',
      url: 'https://github.com/GermainGihozo',
    },
    {
      icon: Mail,
      label: 'Email',
      url: 'mailto:gihozondahayogermain@gmail.com',
    },
  ];

  return (
    <footer className={`${darkMode ? 'bg-stone-950 border-stone-800' : 'bg-stone-100 border-stone-200'} border-t`}>
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center font-bold text-white shadow-lg">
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
            <p className={`text-sm leading-relaxed ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
              Building practical digital solutions and leveraging technology to solve real-world problems.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={`text-sm font-bold mb-4 ${darkMode ? 'text-white' : 'text-stone-900'}`}>
              Quick Links
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {quickLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`text-sm text-left transition-colors ${
                    darkMode
                      ? 'text-stone-400 hover:text-emerald-400'
                      : 'text-stone-600 hover:text-emerald-600'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className={`text-sm font-bold mb-4 ${darkMode ? 'text-white' : 'text-stone-900'}`}>
              Get In Touch
            </h4>
            <div className="space-y-3">
              <a
                href="mailto:gihozondahayogermain@gmail.com"
                className={`flex items-center space-x-2 text-sm transition-colors ${
                  darkMode
                    ? 'text-stone-400 hover:text-emerald-400'
                    : 'text-stone-600 hover:text-emerald-600'
                }`}
              >
                <Mail size={16} />
                <span>gihozondahayogermain@gmail.com</span>
              </a>
              <a
                href="tel:+250784873039"
                className={`flex items-center space-x-2 text-sm transition-colors ${
                  darkMode
                    ? 'text-stone-400 hover:text-emerald-400'
                    : 'text-stone-600 hover:text-emerald-600'
                }`}
              >
                <Phone size={16} />
                <span>+250 784 873 039</span>
              </a>
              <div className="flex space-x-3 pt-2">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300 ${
                      darkMode
                        ? 'bg-stone-900 hover:bg-emerald-900/30 text-stone-400 hover:text-emerald-400'
                        : 'bg-white hover:bg-emerald-50 text-stone-600 hover:text-emerald-600'
                    }`}
                  >
                    <social.icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={`pt-8 border-t ${darkMode ? 'border-stone-800' : 'border-stone-200'}`}>
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className={`text-sm ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
              © {currentYear} Germain Igihozo. All rights reserved.
            </p>
            <p className={`text-sm flex items-center ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
              Built with <Heart size={14} className="mx-1 text-emerald-500" /> using React & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
