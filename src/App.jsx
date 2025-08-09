import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Linkedin, Code, Cpu, Terminal, Wrench, ChevronDown, Menu, X } from 'lucide-react';
import './App.css';

// Import images
import modernEmbeddedImg from './assets/search_images/PZpZi0loq0XS.jpg';
import linuxKernelImg from './assets/search_images/qybtV788nd3R.jpg';
import stm32TutorialImg from './assets/search_images/Oez8YhORsRPG.jpg';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  const skills = {
    'Programming Languages': ['C', 'C++', 'Python', 'Bash'],
    'Embedded Systems': ['AVR', 'STM32', 'ARM Cortex-M', 'RTOS', 'I2C', 'SPI', 'UART', 'GPIO'],
    'System Programming': ['Linux utilities', 'Memory mapping', 'IPC', 'System calls'],
    'Tools & Platforms': ['Linux/Unix OS', 'QEMU Emulator', 'MATLAB Simulink', 'Git', 'GitHub']
  };

  const projects = [
    {
      title: 'Advanced Driver Assistance System (ADAS)',
      description: 'Developed a GUI-based system with DMS, Blind Spot Detection, and Cruise Control. Achieved 90% accuracy at 20 FPS with ±1 km/h precision for braking control.',
      technologies: ['Computer Vision', 'Real-time Processing', 'GUI Development']
    },
    {
      title: 'Programming Linux Utilities & Shell Projects',
      description: 'Developed Unix-based system utilities in C with command parsing, process forking, piping, file redirection, and signal handling.',
      technologies: ['C Programming', 'System Calls', 'Unix/Linux', 'IPC']
    },
    {
      title: 'RealTime JSON Sensor Actuator Manager',
      description: 'Designed an embedded system for STM32 microcontrollers with JSON commands over UART. Utilized FreeRTOS for real-time task management.',
      technologies: ['STM32', 'FreeRTOS', 'JSON', 'UART', 'Real-time Systems']
    }
  ];

  const experience = [
    {
      title: 'Embedded Linux Trainee',
      company: 'National Telecommunication Institute (NTI)',
      period: '2025 – Present',
      description: 'Intensive training in Embedded Linux development, working with kernel modules, device drivers, and embedded Linux build systems (Yocto, Buildroot).',
      highlights: ['Kernel modules', 'Device drivers', 'Yocto/Buildroot', 'Raspberry Pi/ARM', 'Real-time applications']
    },
    {
      title: 'Embedded Systems Trainee',
      company: 'Learn-In-Depth Academy',
      period: '2023 – 2024',
      description: 'Developed firmware for STM32 microcontrollers using C with ARM Cortex-M architecture.',
      highlights: ['STM32 firmware', 'ARM Cortex-M', 'UART/I2C/SPI', 'RTOS', 'Linux development']
    }
  ];

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-900/90 backdrop-blur-sm border-b border-blue-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-xl font-bold text-blue-400"
            >
              Mohamed Magdi
            </motion.div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {['About', 'Experience', 'Skills', 'Projects', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="hover:text-blue-400 transition-colors duration-200"
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="md:hidden py-4 border-t border-blue-500/20"
            >
              {['About', 'Experience', 'Skills', 'Projects', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left py-2 hover:text-blue-400 transition-colors duration-200"
                >
                  {item}
                </button>
              ))}
            </motion.div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20" />
          <img 
            src={modernEmbeddedImg} 
            alt="Modern Embedded Systems" 
            className="w-full h-full object-cover opacity-20"
          />
        </motion.div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
          >
            Mohamed Magdi
          </motion.h1>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-2xl md:text-3xl mb-8 text-blue-300"
          >
            Junior Embedded & Systems Engineer
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl mb-12 text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            Highly motivated engineer with strong hands-on experience in Embedded Linux, C, Python, and Linux-based environments. 
            Currently training in Embedded Linux at NTI with expertise in system-level programming and embedded software testing.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-6 mb-12"
          >
            <div className="flex items-center gap-2 text-gray-300">
              <MapPin size={20} className="text-blue-400" />
              <span>Cairo, Egypt</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <Phone size={20} className="text-blue-400" />
              <span>+201507933174</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <Mail size={20} className="text-blue-400" />
              <span>mohamed.m.alsehli@gmail.com</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex justify-center gap-6"
          >
            <a href="#" className="p-3 bg-blue-600/20 rounded-full hover:bg-blue-600/40 transition-colors duration-200">
              <Github size={24} />
            </a>
            <a href="#" className="p-3 bg-blue-600/20 rounded-full hover:bg-blue-600/40 transition-colors duration-200">
              <Linkedin size={24} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <ChevronDown size={32} className="animate-bounce text-blue-400" />
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
          >
            Work Experience & Education
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Experience */}
            <div>
              <h3 className="text-2xl font-semibold mb-8 text-blue-300">Work Experience</h3>
              <div className="space-y-8">
                {experience.map((exp, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className="bg-slate-700/50 p-6 rounded-lg border border-blue-500/20"
                  >
                    <h4 className="text-xl font-semibold text-white">{exp.title}</h4>
                    <p className="text-blue-400 mb-2">{exp.company} | {exp.period}</p>
                    <p className="text-gray-300 mb-4">{exp.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.highlights.map((highlight, i) => (
                        <span key={i} className="px-3 py-1 bg-blue-600/20 text-blue-300 rounded-full text-sm">
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h3 className="text-2xl font-semibold mb-8 text-blue-300">Education</h3>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-slate-700/50 p-6 rounded-lg border border-blue-500/20 mb-8"
              >
                <h4 className="text-xl font-semibold text-white">Bachelor of Mechatronics Engineering</h4>
                <p className="text-blue-400 mb-4">Tanta University | Graduated 2024 | GPA: 3.0</p>
                
                <h5 className="text-lg font-semibold text-white mb-2">Graduation Project: Advanced Driver Assistance System (ADAS)</h5>
                <ul className="text-gray-300 space-y-1">
                  <li>• Developed DMS, Blind Spot Detection, and Cruise Control</li>
                  <li>• Achieved 90% accuracy at 20 FPS for detection systems</li>
                  <li>• Implemented braking control with ±1 km/h precision</li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="rounded-lg overflow-hidden"
              >
                <img 
                  src={linuxKernelImg} 
                  alt="Linux Kernel Development" 
                  className="w-full h-64 object-cover"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
          >
            Technical Skills
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Object.entries(skills).map(([category, skillList], index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-slate-700/50 p-6 rounded-lg border border-blue-500/20"
              >
                <div className="flex items-center mb-4">
                  {category === 'Programming Languages' && <Code className="text-blue-400 mr-2" size={24} />}
                  {category === 'Embedded Systems' && <Cpu className="text-blue-400 mr-2" size={24} />}
                  {category === 'System Programming' && <Terminal className="text-blue-400 mr-2" size={24} />}
                  {category === 'Tools & Platforms' && <Wrench className="text-blue-400 mr-2" size={24} />}
                  <h3 className="text-lg font-semibold text-white">{category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skillList.map((skill, i) => (
                    <span key={i} className="px-3 py-1 bg-blue-600/20 text-blue-300 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
          >
            Key Projects
          </motion.h2>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              {projects.map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="bg-slate-700/50 p-6 rounded-lg border border-blue-500/20 hover:border-blue-400/40 transition-colors duration-200"
                >
                  <h3 className="text-xl font-semibold text-white mb-3">{project.title}</h3>
                  <p className="text-gray-300 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-purple-600/20 text-purple-300 rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="flex items-center justify-center"
            >
              <div className="rounded-lg overflow-hidden">
                <img 
                  src={stm32TutorialImg} 
                  alt="STM32 Programming" 
                  className="w-full h-80 object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
          >
            Get In Touch
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-300 mb-12"
          >
            I'm always interested in new opportunities and collaborations in embedded systems and Linux development.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-8"
          >
            <a 
              href="mailto:mohamed.m.alsehli@gmail.com"
              className="flex items-center gap-3 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors duration-200"
            >
              <Mail size={20} />
              <span>Email Me</span>
            </a>
            <a 
              href="tel:+201507933174"
              className="flex items-center gap-3 px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors duration-200"
            >
              <Phone size={20} />
              <span>Call Me</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-slate-900 border-t border-blue-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            © 2025 Mohamed Magdi. Built with React and Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;

