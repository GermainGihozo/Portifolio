import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin, Calendar } from 'lucide-react';
import { experienceData, educationData } from '../data/experienceData';

const Experience = ({ darkMode }) => {
  return (
    <section
      id="experience"
      className={`min-h-screen flex items-center justify-center px-6 md:px-16 py-20 ${darkMode ? 'bg-stone-950' : 'bg-stone-50'}`}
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
            Experience & <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">Education</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Professional Experience */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center space-x-3 mb-8"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                darkMode ? 'bg-emerald-900/30' : 'bg-emerald-50'
              }`}>
                <Briefcase className={darkMode ? 'text-emerald-400' : 'text-emerald-600'} size={24} />
              </div>
              <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-stone-900'}`}>
                Professional Experience
              </h3>
            </motion.div>

            <div className="space-y-6">
              {experienceData.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative p-6 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl ${
                    darkMode ? 'bg-stone-900 border border-stone-800' : 'bg-white border border-stone-100'
                  }`}
                >
                  {/* Timeline Connector */}
                  {index < experienceData.length - 1 && (
                    <div className={`absolute left-8 top-full w-0.5 h-6 ${
                      darkMode ? 'bg-stone-800' : 'bg-stone-200'
                    }`} />
                  )}

                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className={`text-xl font-bold mb-1 ${darkMode ? 'text-white' : 'text-stone-900'}`}>
                        {exp.role}
                      </h4>
                      <p className={`text-base font-semibold ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>
                        {exp.company}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      darkMode ? 'bg-stone-800 text-stone-400' : 'bg-stone-100 text-stone-600'
                    }`}>
                      {exp.type}
                    </span>
                  </div>

                  <div className={`flex flex-wrap gap-3 mb-4 text-sm ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                    <div className="flex items-center space-x-1">
                      <MapPin size={16} />
                      <span>{exp.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar size={16} />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <p className={`mb-4 ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                    {exp.description}
                  </p>

                  <div className={`pt-4 border-t ${darkMode ? 'border-stone-800' : 'border-stone-100'}`}>
                    <p className={`text-sm font-semibold mb-2 ${darkMode ? 'text-stone-300' : 'text-stone-700'}`}>
                      Key Responsibilities:
                    </p>
                    <ul className={`space-y-1 text-sm ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                      {exp.responsibilities.map((resp, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-emerald-500 mr-2">•</span>
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center space-x-3 mb-8"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                darkMode ? 'bg-emerald-900/30' : 'bg-emerald-50'
              }`}>
                <GraduationCap className={darkMode ? 'text-emerald-400' : 'text-emerald-600'} size={24} />
              </div>
              <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-stone-900'}`}>
                Education
              </h3>
            </motion.div>

            <div className="space-y-6">
              {educationData.map((edu, index) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative p-6 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl ${
                    darkMode ? 'bg-stone-900 border border-stone-800' : 'bg-white border border-stone-100'
                  }`}
                >
                  {/* Timeline Connector */}
                  {index < educationData.length - 1 && (
                    <div className={`absolute left-8 top-full w-0.5 h-6 ${
                      darkMode ? 'bg-stone-800' : 'bg-stone-200'
                    }`} />
                  )}

                  <h4 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-stone-900'}`}>
                    {edu.degree}
                  </h4>
                  <p className={`text-base font-semibold mb-4 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>
                    {edu.institution}
                  </p>

                  <div className={`flex flex-wrap gap-3 mb-4 text-sm ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                    <div className="flex items-center space-x-1">
                      <MapPin size={16} />
                      <span>{edu.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar size={16} />
                      <span>{edu.period}</span>
                    </div>
                  </div>

                  <p className={`mb-4 ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                    {edu.description}
                  </p>

                  <div className={`pt-4 border-t ${darkMode ? 'border-stone-800' : 'border-stone-100'}`}>
                    <p className={`text-sm font-semibold mb-2 ${darkMode ? 'text-stone-300' : 'text-stone-700'}`}>
                      Key Areas:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {edu.highlights.map((highlight, i) => (
                        <span
                          key={i}
                          className={`px-3 py-1 rounded-lg text-sm font-medium ${
                            darkMode ? 'bg-stone-800 text-stone-300' : 'bg-stone-100 text-stone-700'
                          }`}
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
