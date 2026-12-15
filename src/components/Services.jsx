import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code, Laptop, Smartphone, Settings, Cpu, 
  Network, Palette, BarChart, Brain 
} from 'lucide-react';
import { servicesData } from '../data/servicesData';

const Services = ({ darkMode }) => {
  const iconMap = {
    code: Code,
    laptop: Laptop,
    smartphone: Smartphone,
    settings: Settings,
    cpu: Cpu,
    network: Network,
    palette: Palette,
    'bar-chart': BarChart,
    brain: Brain,
  };

  return (
    <section
      id="services"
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
            Services I <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">Offer</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-600 mx-auto rounded-full" />
          <p className={`mt-6 text-lg ${darkMode ? 'text-stone-400' : 'text-stone-600'} max-w-3xl mx-auto`}>
            Comprehensive technology services from development to IT support and consulting.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service, index) => {
            const IconComponent = iconMap[service.icon];
            
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`group p-6 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${
                  darkMode 
                    ? 'bg-stone-800 hover:bg-stone-800/70 border border-stone-700' 
                    : 'bg-white hover:bg-stone-50 border border-stone-100'
                }`}
              >
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 ${
                  darkMode 
                    ? 'bg-emerald-900/30 group-hover:bg-emerald-900/50' 
                    : 'bg-emerald-50 group-hover:bg-emerald-100'
                }`}>
                  <IconComponent 
                    className={`transition-all duration-300 ${
                      darkMode ? 'text-emerald-400' : 'text-emerald-600'
                    } group-hover:scale-110`} 
                    size={28} 
                  />
                </div>

                {/* Title */}
                <h3 className={`text-xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-stone-900'}`}>
                  {service.title}
                </h3>

                {/* Description */}
                <p className={`mb-4 text-sm leading-relaxed ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                  {service.description}
                </p>

                {/* Features List */}
                <ul className={`space-y-2 text-sm ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <span className={`mr-2 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className={`mt-16 p-8 rounded-2xl text-center ${
            darkMode 
              ? 'bg-gradient-to-r from-emerald-900/30 to-teal-900/30 border border-stone-800' 
              : 'bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100'
          }`}
        >
          <h3 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-stone-900'}`}>
            Ready to Work Together?
          </h3>
          <p className={`text-lg mb-6 ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
            Let's discuss how I can help bring your project to life.
          </p>
          <button
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white rounded-full font-medium text-base transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Get in Touch
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
