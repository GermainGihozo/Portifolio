import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Loader, CheckCircle, XCircle, Download } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import emailjs from '@emailjs/browser';

const Contact = ({ darkMode }) => {
  const form = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error', null
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'gihozondahayogermain@gmail.com',
      link: 'mailto:gihozondahayogermain@gmail.com'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+250 784 873 039',
      link: 'tel:+250784873039'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Kigali, Rwanda',
      link: null
    }
  ];

  const socialLinks = [
    {
      icon: FaGithub,
      label: 'GitHub',
      url: 'https://github.com/GermainGihozo'
    },
    {
      icon: FaLinkedin,
      label: 'LinkedIn',
      url: 'https://linkedin.com'
    }
  ];

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    setSubmitStatus(null);

    emailjs
      .sendForm(
        'service_uyyhhg3',
        'template_c2txmv4',
        form.current,
        '7rYgl24uwNaGRAE24'
      )
      .then(
        (result) => {
          setSubmitStatus('success');
          setFormData({ name: '', email: '', subject: '', message: '' });
          setTimeout(() => setSubmitStatus(null), 5000);
        },
        (error) => {
          setSubmitStatus('error');
          setTimeout(() => setSubmitStatus(null), 5000);
        }
      )
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <section
      id="contact"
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
            Get In <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-600 mx-auto rounded-full" />
          <p className={`mt-6 text-lg ${darkMode ? 'text-stone-400' : 'text-stone-600'} max-w-3xl mx-auto`}>
            Have a project in mind or want to discuss opportunities? Feel free to reach out!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-8"
          >
            <div>
              <h3 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-stone-900'}`}>
                Contact Information
              </h3>
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex items-start space-x-4 p-4 rounded-xl transition-colors ${
                      darkMode ? 'bg-stone-900 hover:bg-stone-800' : 'bg-white hover:bg-stone-50'
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      darkMode ? 'bg-emerald-900/30' : 'bg-emerald-50'
                    }`}>
                      <info.icon className={darkMode ? 'text-emerald-400' : 'text-emerald-600'} size={20} />
                    </div>
                    <div>
                      <p className={`text-sm font-medium mb-1 ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
                        {info.label}
                      </p>
                      {info.link ? (
                        <a
                          href={info.link}
                          className={`text-base font-semibold hover:text-emerald-500 transition-colors ${
                            darkMode ? 'text-white' : 'text-stone-900'
                          }`}
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className={`text-base font-semibold ${darkMode ? 'text-white' : 'text-stone-900'}`}>
                          {info.value}
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className={`text-lg font-bold mb-4 ${darkMode ? 'text-white' : 'text-stone-900'}`}>
                Connect With Me
              </h4>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                      darkMode
                        ? 'bg-stone-900 hover:bg-emerald-900/30 text-stone-400 hover:text-emerald-400'
                        : 'bg-white hover:bg-emerald-50 text-stone-600 hover:text-emerald-600 shadow-md hover:shadow-lg'
                    }`}
                    aria-label={social.label}
                  >
                    <social.icon size={20} />
                  </a>
                ))}
              </div>
            </div>

            {/* Download CV */}
            <a
              href="https://drive.google.com/file/d/1GVQeo-TlJR7_rmmnknLGKfRmIACwzk2j/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all ${
                darkMode
                  ? 'bg-stone-900 hover:bg-stone-800 text-emerald-400'
                  : 'bg-white hover:bg-emerald-50 text-emerald-600 shadow-md hover:shadow-lg'
              }`}
            >
              <Download size={18} />
              <span>Download My CV</span>
            </a>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <form
              ref={form}
              onSubmit={handleSubmit}
              className={`p-8 rounded-2xl shadow-xl ${darkMode ? 'bg-stone-900' : 'bg-white'}`}
            >
              <h3 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-stone-900'}`}>
                Send Me a Message
              </h3>

              <div className="space-y-5">
                {/* Name Field */}
                <div>
                  <label htmlFor="name" className={`block text-sm font-medium mb-2 ${darkMode ? 'text-stone-300' : 'text-stone-700'}`}>
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl transition-colors ${
                      darkMode
                        ? 'bg-stone-800 border-stone-700 text-white focus:border-emerald-400'
                        : 'bg-stone-50 border-stone-200 text-stone-900 focus:border-emerald-600'
                    } border-2 focus:outline-none ${errors.name ? 'border-red-500' : ''}`}
                    placeholder="John Doe"
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className={`block text-sm font-medium mb-2 ${darkMode ? 'text-stone-300' : 'text-stone-700'}`}>
                    Your Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl transition-colors ${
                      darkMode
                        ? 'bg-stone-800 border-stone-700 text-white focus:border-emerald-400'
                        : 'bg-stone-50 border-stone-200 text-stone-900 focus:border-emerald-600'
                    } border-2 focus:outline-none ${errors.email ? 'border-red-500' : ''}`}
                    placeholder="john@example.com"
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>

                {/* Subject Field */}
                <div>
                  <label htmlFor="subject" className={`block text-sm font-medium mb-2 ${darkMode ? 'text-stone-300' : 'text-stone-700'}`}>
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl transition-colors ${
                      darkMode
                        ? 'bg-stone-800 border-stone-700 text-white focus:border-emerald-400'
                        : 'bg-stone-50 border-stone-200 text-stone-900 focus:border-emerald-600'
                    } border-2 focus:outline-none ${errors.subject ? 'border-red-500' : ''}`}
                    placeholder="Project Inquiry"
                  />
                  {errors.subject && <p className="text-red-500 text-sm mt-1">{errors.subject}</p>}
                </div>

                {/* Message Field */}
                <div>
                  <label htmlFor="message" className={`block text-sm font-medium mb-2 ${darkMode ? 'text-stone-300' : 'text-stone-700'}`}>
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="6"
                    className={`w-full px-4 py-3 rounded-xl transition-colors resize-none ${
                      darkMode
                        ? 'bg-stone-800 border-stone-700 text-white focus:border-emerald-400'
                        : 'bg-stone-50 border-stone-200 text-stone-900 focus:border-emerald-600'
                    } border-2 focus:outline-none ${errors.message ? 'border-red-500' : ''}`}
                    placeholder="Tell me about your project..."
                  />
                  {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 disabled:from-stone-500 disabled:to-stone-600 text-white rounded-xl font-medium text-base transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader className="animate-spin" size={20} />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                {/* Status Messages */}
                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center space-x-2 p-4 bg-emerald-500/10 border border-emerald-500 rounded-xl text-emerald-500"
                  >
                    <CheckCircle size={20} />
                    <span>Message sent successfully! I'll get back to you soon.</span>
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center space-x-2 p-4 bg-red-500/10 border border-red-500 rounded-xl text-red-500"
                  >
                    <XCircle size={20} />
                    <span>Failed to send message. Please try again or email me directly.</span>
                  </motion.div>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
