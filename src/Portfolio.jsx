import React, { useState } from "react";
import {
  Menu,
  X,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code2,
  Server,
  Palette,
  Box,
} from "lucide-react";

// Framer Motion is not available, so we'll use CSS animations with React state management
const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const skills = [
    { name: "HTML5", icon: "🌐", color: "bg-orange-500", level: 95 },
    { name: "CSS3", icon: "🎨", color: "bg-blue-500", level: 90 },
    { name: "JavaScript", icon: "⚡", color: "bg-yellow-500", level: 92 },
    { name: "Bootstrap", icon: "🔷", color: "bg-purple-500", level: 88 },
    { name: "React.js", icon: "⚛️", color: "bg-cyan-500", level: 85 },
    { name: "Node.js", icon: "🟢", color: "bg-green-500", level: 87 },
    { name: "Express.js", icon: "🚂", color: "bg-gray-600", level: 86 },
  ];

  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "Full-stack e-commerce site with Express backend, Bootstrap UI, and secure payment integration",
      tech: ["Node.js", "Express", "Bootstrap", "JavaScript"],
      image: "🛒",
      link: "#",
    },
    {
      title: "Task Management App",
      description:
        "Real-time task manager with React frontend and Node.js backend using WebSockets",
      tech: ["React", "Node.js", "CSS3", "Express"],
      image: "✅",
      link: "#",
    },
    {
      title: "Portfolio CMS",
      description:
        "Content management system for portfolio websites with responsive Bootstrap design",
      tech: ["Express", "Bootstrap", "HTML5", "JavaScript"],
      image: "📝",
      link: "#",
    },
    {
      title: "Weather Dashboard",
      description:
        "Interactive weather app fetching real-time data with beautiful CSS animations",
      tech: ["JavaScript", "CSS3", "HTML5", "API Integration"],
      image: "🌤️",
      link: "#",
    },
    {
      title: "Blog Platform",
      description:
        "RESTful blog API with authentication, CRUD operations, and responsive frontend",
      tech: ["Node.js", "Express", "Bootstrap", "React"],
      image: "📰",
      link: "#",
    },
    {
      title: "Chat Application",
      description:
        "Real-time chat app with Socket.io, user authentication, and modern UI",
      tech: ["Node.js", "Express", "JavaScript", "CSS3"],
      image: "💬",
      link: "#",
    },
  ];

  const experience = [
    {
      role: "Full Stack Developer",
      company: "Tech Solutions Inc.",
      period: "2025 - Present",
      description:
        "Building scalable web applications using React, Node.js, and Express. Implemented responsive designs with Bootstrap and custom CSS.",
    },
    {
      role: "Frontend Developer",
      company: "Digital Agency",
      period: "2024 - 2025",
      description:
        "Developed interactive user interfaces with HTML5, CSS3, and JavaScript. Created reusable components with Bootstrap framework.",
    },
   
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white">
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        @keyframes progressBar {
          from { width: 0; }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out forwards;
        }

        .animate-slideInLeft {
          animation: slideInLeft 0.8s ease-out forwards;
        }

        .animate-slideInRight {
          animation: slideInRight 0.8s ease-out forwards;
        }

        .animate-scaleIn {
          animation: scaleIn 0.6s ease-out forwards;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .skill-bar {
          animation: progressBar 1.5s ease-out forwards;
        }

        .card-hover {
          transition: all 0.3s ease;
        }

        .card-hover:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(59, 130, 246, 0.3);
        }

        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-400 { animation-delay: 0.4s; }
        .delay-500 { animation-delay: 0.5s; }
        .delay-600 { animation-delay: 0.6s; }
        .delay-700 { animation-delay: 0.7s; }

        .opacity-0 { opacity: 0; }
      `}</style>

      {/* Navigation */}
      <nav className="fixed w-full bg-gray-900/80 backdrop-blur-md z-50 animate-fadeIn">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              DevPortfolio
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {["Home", "Skills", "Projects", "Experience", "Contact"].map(
                (item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="hover:text-blue-400 transition-colors duration-300"
                    onClick={() => setActiveSection(item.toLowerCase())}
                  >
                    {item}
                  </a>
                )
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-gray-800 animate-fadeIn">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {["Home", "Skills", "Projects", "Experience", "Contact"].map(
                (item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="block px-3 py-2 hover:bg-gray-700 rounded-md"
                    onClick={() => {
                      setIsMenuOpen(false);
                      setActiveSection(item.toLowerCase());
                    }}
                  >
                    {item}
                  </a>
                )
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center pt-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto w-full">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            {/* Left Side - Text Content */}
            <div className="flex-1 text-center lg:text-left animate-slideInLeft opacity-0">
              <h2 className="text-xl sm:text-2xl text-blue-400 mb-4 font-semibold">
                Hello, I'm
              </h2>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Nadeem Watto
              </h1>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-300 mb-6">
                Full Stack Developer
              </h3>
              <p className="text-base sm:text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto lg:mx-0">
                Passionate about building modern web applications with React,
                Node.js & Express. Specializing in creating responsive,
                user-friendly interfaces and robust backend systems.
              </p>
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 mb-8">
                <a
                  href="#projects"
                  className="bg-blue-500 hover:bg-blue-600 px-6 sm:px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
                >
                  View Projects
                </a>
                <a
                  href="#contact"
                  className="border-2 border-blue-500 hover:bg-blue-500 px-6 sm:px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
                >
                  Contact Me
                </a>
              </div>
              <div className="flex justify-center lg:justify-start gap-6">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 transition-colors transform hover:scale-110 duration-300"
                >
                  <Github size={28} />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 transition-colors transform hover:scale-110 duration-300"
                >
                  <Linkedin size={28} />
                </a>
                <a
                  href="mailto:contact@example.com"
                  className="hover:text-blue-400 transition-colors transform hover:scale-110 duration-300"
                >
                  <Mail size={28} />
                </a>
              </div>
            </div>

            {/* Right Side - Profile Image */}
            <div className="flex-1 flex justify-center lg:justify-end animate-slideInRight opacity-0 delay-300">
              <div className="relative">
                {/* Animated border ring */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full animate-float blur-xl opacity-50"></div>

                {/* Main image container */}
                <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-blue-500 shadow-2xl">
                  {/* Profile Image - Replace with actual image */}
                  <div className="w-full h-full bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center">
                    <img
                      src="/nport.jpeg"
                      alt="John Anderson"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Replace the SVG above with an actual image like this: */}
                  {/* <img src="your-image-url.jpg" alt="John Anderson" className="w-full h-full object-cover" /> */}
                </div>

                {/* Floating badges */}
                <div className="absolute -bottom-4 -right-4 bg-blue-500 text-white px-4 py-2 rounded-full font-semibold shadow-lg animate-float hidden sm:block">
                  Available for Work
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12 sm:mb-16 animate-fadeInUp">
            Technical Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {skills.map((skill, index) => (
              <div
                key={skill.name}
                className={`bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl card-hover animate-scaleIn opacity-0 delay-${index}00`}
              >
                <div className="flex items-center mb-4">
                  <span className="text-4xl mr-4">{skill.icon}</span>
                  <h3 className="text-xl font-semibold">{skill.name}</h3>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                  <div
                    className={`${skill.color} h-full skill-bar rounded-full`}
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
                <p className="text-right text-sm text-gray-400 mt-2">
                  {skill.level}%
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/50"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12 sm:mb-16 animate-fadeInUp">
            Featured Projects
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className={`bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden card-hover animate-fadeInUp opacity-0 delay-${index}00`}
              >
                <div className="text-6xl text-center py-8 bg-gradient-to-br from-blue-500/20 to-purple-500/20">
                  {project.image}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-gray-400 mb-4 text-sm">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.link}
                    className="flex items-center text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    View Project <ExternalLink size={16} className="ml-2" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section
        id="experience"
        className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12 sm:mb-16 animate-fadeInUp">
            Work Experience
          </h2>
          <div className="space-y-6 sm:space-y-8">
            {experience.map((exp, index) => (
              <div
                key={exp.company}
                className={`bg-gray-800/50 backdrop-blur-sm p-6 sm:p-8 rounded-xl border-l-4 border-blue-500 animate-slideInLeft opacity-0 delay-${
                  index * 2
                }00`}
              >
                <h3 className="text-xl sm:text-2xl font-bold mb-2">
                  {exp.role}
                </h3>
                <p className="text-blue-400 mb-2">{exp.company}</p>
                <p className="text-gray-400 text-sm mb-4">{exp.period}</p>
                <p className="text-gray-300">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/50"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 sm:mb-8 animate-fadeInUp">
            Let's Work Together
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 mb-8 sm:mb-12 animate-fadeInUp delay-200 px-4">
            I'm always open to discussing new projects and opportunities
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl card-hover animate-scaleIn opacity-0 delay-200">
              <Mail size={40} className="mx-auto mb-4 text-blue-400" />
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-gray-400 text-sm sm:text-base break-words">
                contact@example.com
              </p>
            </div>
            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl card-hover animate-scaleIn opacity-0 delay-400">
              <Github size={40} className="mx-auto mb-4 text-blue-400" />
              <h3 className="font-semibold mb-2">GitHub</h3>
              <p className="text-gray-400 text-sm sm:text-base">
                @yourusername
              </p>
            </div>
            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl card-hover animate-scaleIn opacity-0 delay-600 sm:col-span-2 lg:col-span-1">
              <Linkedin size={40} className="mx-auto mb-4 text-blue-400" />
              <h3 className="font-semibold mb-2">LinkedIn</h3>
              <p className="text-gray-400 text-sm sm:text-base">
                John Anderson
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-6 sm:py-8 text-center text-gray-400 animate-fadeIn px-4">
        <p className="text-sm sm:text-base">
          © 2026 John Anderson. Built with React, HTML5, CSS3, JavaScript &
          Node.js
        </p>
        <p className="mt-2 text-xs sm:text-sm">
          Designed with passion for modern web development
        </p>
      </footer>
    </div>
  );
};

export default Portfolio;
