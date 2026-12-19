import React from 'react';
import { motion } from 'framer-motion';
import { Code, Server, Smartphone, Brain, Download } from 'lucide-react';
import aboutImage from '../assets/w-others.jpg';

const About = ({ darkMode }) => {
  const highlights = [
    {
      icon: Code,
      title: 'Full-Stack Development',
      description: 'Building complete web solutions from frontend to backend'
    },
    {
      icon: Brain,
      title: 'AI & ML Projects',
      description: 'Developing intelligent systems with machine learning'
    },
    {
      icon: Server,
      title: 'IT Infrastructure',
      description: 'Managing systems and technical operations'
    },
    {
      icon: Smartphone,
      title: 'Mobile Development',
      description: 'Creating cross-platform mobile applications'
    }
  ];

  const stats = [
    { label: 'Years Experience', value: '2+' },
    { label: 'Projects Completed', value: '10+' },
    { label: 'Technologies', value: '25+' },
  ];

  return (
    <section
      id="about"
      className={`min-h-screen flex items-center justify-center px-6 md:px-16 py-20 ${darkMode ? 'bg-stone-900' : 'bg-white'}`}
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-stone-900'}`}>
            About <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl blur-2xl opacity-20" />
              <div className={`relative rounded-2xl overflow-hidden shadow-2xl ${darkMode ? 'ring-2 ring-stone-800' : 'ring-2 ring-stone-100'}`}>
                <img
                  src={aboutImage}
                  alt="About Germain"
                  className="w-full h-auto object-cover"
                />
              </div>
              {/* Experience Badge */}
              <div className={`absolute -bottom-6 -right-6 px-6 py-4 rounded-2xl shadow-xl backdrop-blur-sm ${darkMode ? 'bg-stone-800/90' : 'bg-white/90'}`}>
                <p className={`text-sm font-medium ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                  Experience
                </p>
                <p className="text-3xl font-bold bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                  2+ Years
                </p>
              </div>
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div>
              <h3 className={`text-2xl md:text-3xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-stone-900'}`}>
                Building software that makes a difference
              </h3>
              <p className={`text-base md:text-lg leading-relaxed mb-4 ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                I'm a Software Developer and IT Professional with a Bachelor's degree in Information Technology from Rwanda. 
                My journey in tech is driven by a simple belief: technology should solve real problems and create meaningful impact.
              </p>
              <p className={`text-base md:text-lg leading-relaxed mb-4 ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                From full-stack web applications to AI-powered systems, from blockchain solutions to IT infrastructure 
                management—I bring a versatile skill set and hands-on experience to every project. Currently working as 
                a trainer at CBK Kabaya TSS, teaching Machine Learning, Cloud Computing, and IoT, while continuing to 
                deliver freelance software development and graphic design solutions.
              </p>
              <p className={`text-base md:text-lg leading-relaxed ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                When I'm not coding, you'll find me exploring emerging technologies, contributing to tech communities, 
                or mentoring aspiring developers. I'm always open to exciting opportunities and collaborations.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 py-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className={`text-center p-4 rounded-xl transition-all duration-300 ${
                    darkMode ? 'bg-stone-800 hover:bg-stone-800/70' : 'bg-stone-50 hover:bg-stone-100'
                  }`}
                >
                  <p className="text-3xl font-bold bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent mb-1">
                    {stat.value}
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-4 rounded-xl ${darkMode ? 'bg-stone-800 hover:bg-stone-800/70' : 'bg-stone-50 hover:bg-stone-100'} transition-colors`}
                >
                  <item.icon className={`${darkMode ? 'text-emerald-400' : 'text-emerald-600'} mb-2`} size={28} />
                  <h4 className={`font-semibold mb-1 ${darkMode ? 'text-white' : 'text-stone-900'}`}>
                    {item.title}
                  </h4>
                  <p className={`text-sm ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.a
              href="https://drive.google.com/file/d/1GVQeo-TlJR7_rmmnknLGKfRmIACwzk2j/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-2 px-8 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white rounded-2xl font-semibold text-base transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <Download size={18} />
              <span>Download my CV</span>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
