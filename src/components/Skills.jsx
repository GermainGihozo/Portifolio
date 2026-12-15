import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code, Monitor, Server, Smartphone, Database, 
  Brain, Cpu, Zap, Palette 
} from 'lucide-react';
import { skillsData } from '../data/skillsData';

const Skills = ({ darkMode }) => {
  const iconMap = {
    code: Code,
    monitor: Monitor,
    server: Server,
    smartphone: Smartphone,
    database: Database,
    brain: Brain,
    cpu: Cpu,
    zap: Zap,
    palette: Palette,
  };

  return (
    <section
      id="skills"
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
            Technical <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-600 mx-auto rounded-full" />
          <p className={`mt-6 text-lg ${darkMode ? 'text-stone-400' : 'text-stone-600'} max-w-3xl mx-auto`}>
            A comprehensive skill set spanning software development, IT infrastructure, emerging technologies, and design.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((skillCategory, index) => {
            const IconComponent = iconMap[skillCategory.icon];
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`p-6 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl ${
                  darkMode 
                    ? 'bg-stone-900 hover:bg-stone-800 border border-stone-800' 
                    : 'bg-white hover:bg-stone-50 border border-stone-100'
                }`}
              >
                {/* Category Header */}
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    darkMode ? 'bg-emerald-900/30' : 'bg-emerald-50'
                  }`}>
                    <IconComponent 
                      className={darkMode ? 'text-emerald-400' : 'text-emerald-600'} 
                      size={24} 
                    />
                  </div>
                  <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-stone-900'}`}>
                    {skillCategory.category}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="flex flex-wrap gap-2">
                  {skillCategory.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                        darkMode
                          ? 'bg-stone-800 text-stone-300 hover:bg-emerald-900/30 hover:text-emerald-400'
                          : 'bg-stone-100 text-stone-700 hover:bg-emerald-50 hover:text-emerald-600'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className={`mt-12 p-6 rounded-2xl text-center ${
            darkMode ? 'bg-stone-900 border border-stone-800' : 'bg-white border border-stone-100'
          }`}
        >
          <p className={`text-base ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
            Continuously learning and expanding my skill set to stay current with emerging technologies and industry best practices.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
