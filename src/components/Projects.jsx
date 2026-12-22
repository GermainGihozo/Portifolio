import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { projectsData, categories } from '../data/projectsData';
import patientPayImg from '../assets/Projects/Patient Pay System.png';
import safariCelebImg from '../assets/Projects/Safari Celeb Tours.png';
import smartSavingImg from '../assets/Projects/Smart saving track.png';
import niceGardenImg from '../assets/Projects/Nice Garden Hotel.png';
import spotifyCloneImg from '../assets/Projects/spotify_clone.png';
import himshopImg from '../assets/Projects/Himshop Online.png';
import portfolioImg from '../assets/Projects/portfolio.png';
import hblabImg from '../assets/Projects/hblab.png';
import transitGuardImg from '../assets/TransitGuard.png';
import certiChainImg from '../assets/CertiChain BioVerify.png';
import aiWeatherImg from '../assets/AI Weather Advisory System.png';
import edenTerraceImg from '../assets/Eden Terrace.png';

const Projects = ({ darkMode }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = activeCategory === 'All'
    ? projectsData
    : projectsData.filter(project => project.category === activeCategory);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle size={16} className="text-emerald-500" />;
      case 'in-progress':
        return <Clock size={16} className="text-yellow-500" />;
      case 'proposed':
        return <AlertCircle size={16} className="text-blue-500" />;
      default:
        return null;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'in-progress':
        return 'In Progress';
      case 'proposed':
        return 'Proposed';
      default:
        return status;
    }
  };

  const getProjectImage = (image) => {
    if (!image) return null;
    if (image === 'Patient Pay System.png') return patientPayImg;
    if (image === 'Safari Celeb Tours.png') return safariCelebImg;
    if (image === 'Smart saving track.png') return smartSavingImg;
    if (image === 'Nice Garden Hotel.png') return niceGardenImg;
    if (image === 'spotify_clone.png') return spotifyCloneImg;
    if (image === 'Himshop Online.png') return himshopImg;
    if (image === 'portfolio.png') return portfolioImg;
    if (image === 'hblab.png') return hblabImg;
    if (image === 'TransitGuard.png') return transitGuardImg;
    if (image === 'CertiChain BioVerify.png') return certiChainImg;
    if (image === 'AI Weather Advisory System.png') return aiWeatherImg;
    if (image === 'Eden Terrace.png') return edenTerraceImg;
    return null;
  };

  return (
    <section
      id="projects"
      className={`min-h-screen flex items-center justify-center px-6 md:px-16 py-20 ${darkMode ? 'bg-stone-900' : 'bg-white'}`}
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-stone-900'}`}>
            Featured <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-600 mx-auto rounded-full" />
          <p className={`mt-6 text-lg ${darkMode ? 'text-stone-400' : 'text-stone-600'} max-w-3xl mx-auto`}>
            Real-world projects across web development, AI/ML, blockchain, and IT infrastructure
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 rounded-full font-medium text-sm transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg'
                  : darkMode
                  ? 'bg-stone-800 text-stone-300 hover:bg-stone-700'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project, index) => {
              const projectImg = getProjectImage(project.image);
              
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setSelectedProject(project)}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className={`group cursor-pointer rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-2xl ${
                    darkMode ? 'bg-stone-800' : 'bg-white'
                  }`}
                >
                  {/* Project Image or Placeholder */}
                  <div className={`h-48 overflow-hidden ${darkMode ? 'bg-stone-900' : 'bg-stone-100'}`}>
                    {projectImg ? (
                      <img
                        src={projectImg}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-emerald-500/20 to-teal-600/20">
                        <div className={`text-6xl font-bold ${darkMode ? 'text-stone-700' : 'text-stone-300'}`}>
                          {project.title.charAt(0)}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Project Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-stone-900'}`}>
                        {project.title}
                      </h3>
                      <div className="flex items-center space-x-1">
                        {getStatusIcon(project.status)}
                      </div>
                    </div>

                    <p className={`text-sm mb-4 line-clamp-3 ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                      {project.shortDesc}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.slice(0, 3).map((tech, i) => (
                        <span
                          key={i}
                          className={`px-2 py-1 rounded text-xs font-medium ${
                            darkMode ? 'bg-stone-900 text-emerald-400' : 'bg-emerald-50 text-emerald-600'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className={`px-2 py-1 rounded text-xs ${darkMode ? 'text-stone-500' : 'text-stone-400'}`}>
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Status Badge */}
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                        project.status === 'completed'
                          ? 'bg-emerald-500/10 text-emerald-500'
                          : project.status === 'in-progress'
                          ? 'bg-yellow-500/10 text-yellow-500'
                          : 'bg-blue-500/10 text-blue-500'
                      }`}>
                        {getStatusText(project.status)}
                      </span>
                      <span className={`text-sm font-medium ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>
                        View Details →
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* No Projects Message */}
        {filteredProjects.length === 0 && (
          <div className={`text-center py-20 ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
            <p className="text-lg">No projects found in this category.</p>
          </div>
        )}

        {/* Project Details Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0.9, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 50 }}
                onClick={(e) => e.stopPropagation()}
                className={`w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl ${
                  darkMode ? 'bg-stone-900' : 'bg-white'
                }`}
              >
                {/* Modal Header */}
                <div className={`sticky top-0 z-10 p-6 border-b ${darkMode ? 'bg-stone-900 border-stone-800' : 'bg-white border-stone-200'}`}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className={`text-2xl md:text-3xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-stone-900'}`}>
                        {selectedProject.title}
                      </h3>
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(selectedProject.status)}
                        <span className={`text-sm ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                          {getStatusText(selectedProject.status)}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedProject(null)}
                      className={`ml-4 p-2 rounded-lg transition-colors ${
                        darkMode ? 'hover:bg-stone-800' : 'hover:bg-stone-100'
                      }`}
                    >
                      <span className={`text-2xl ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>×</span>
                    </button>
                  </div>
                </div>

                {/* Modal Content */}
                <div className="p-6 space-y-6">
                  <div>
                    <h4 className={`text-lg font-semibold mb-2 ${darkMode ? 'text-white' : 'text-stone-900'}`}>
                      Overview
                    </h4>
                    <p className={`${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                      {selectedProject.overview}
                    </p>
                  </div>

                  <div>
                    <h4 className={`text-lg font-semibold mb-2 ${darkMode ? 'text-white' : 'text-stone-900'}`}>
                      Problem Statement
                    </h4>
                    <p className={`${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                      {selectedProject.problem}
                    </p>
                  </div>

                  <div>
                    <h4 className={`text-lg font-semibold mb-2 ${darkMode ? 'text-white' : 'text-stone-900'}`}>
                      Solution
                    </h4>
                    <p className={`${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                      {selectedProject.solution}
                    </p>
                  </div>

                  <div>
                    <h4 className={`text-lg font-semibold mb-2 ${darkMode ? 'text-white' : 'text-stone-900'}`}>
                      My Contribution
                    </h4>
                    <p className={`${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                      {selectedProject.contribution}
                    </p>
                  </div>

                  <div>
                    <h4 className={`text-lg font-semibold mb-3 ${darkMode ? 'text-white' : 'text-stone-900'}`}>
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className={`px-3 py-1.5 rounded-lg text-sm font-medium ${
                            darkMode ? 'bg-stone-800 text-emerald-400' : 'bg-emerald-50 text-emerald-600'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className={`text-lg font-semibold mb-3 ${darkMode ? 'text-white' : 'text-stone-900'}`}>
                      Key Features
                    </h4>
                    <ul className={`space-y-2 ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                      {selectedProject.features.map((feature, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-emerald-500 mr-2">•</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Links */}
                  <div className="flex flex-wrap gap-4 pt-4">
                    {selectedProject.github && (
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white rounded-full font-medium transition-all"
                      >
                        <FaGithub size={18} />
                        <span>View Code</span>
                      </a>
                    )}
                    {selectedProject.demo && (
                      <a
                        href={selectedProject.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all ${
                          darkMode
                            ? 'border-2 border-emerald-400 text-emerald-400 hover:bg-emerald-900/20'
                            : 'border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50'
                        }`}
                      >
                        <ExternalLink size={18} />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
