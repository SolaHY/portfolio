import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution built with PHP and MySQL. Features include user authentication, product management, shopping cart, and payment integration.",
      image: "https://via.placeholder.com/400x250/667eea/ffffff?text=E-Commerce",
      category: "web",
      technologies: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
      github: "https://github.com",
      live: "https://example.com",
      features: ["User Authentication", "Product Management", "Shopping Cart", "Payment Integration", "Admin Dashboard"]
    },
    {
      id: 2,
      title: "Task Management App",
      description: "A collaborative task management application developed with Java Spring Boot and React. Enables team collaboration with real-time updates.",
      image: "https://via.placeholder.com/400x250/764ba2/ffffff?text=Task+Manager",
      category: "web",
      technologies: ["Java", "Spring Boot", "React", "PostgreSQL", "WebSocket"],
      github: "https://github.com",
      live: "https://example.com",
      features: ["Real-time Collaboration", "Task Assignment", "Progress Tracking", "File Sharing", "Team Management"]
    },
    {
      id: 3,
      title: "Data Analysis Dashboard",
      description: "Python-based data analysis and visualization dashboard for business intelligence. Processes large datasets and presents insights through interactive charts.",
      image: "https://via.placeholder.com/400x250/667eea/ffffff?text=Data+Dashboard",
      category: "data",
      technologies: ["Python", "Pandas", "Matplotlib", "Flask", "SQLite"],
      github: "https://github.com",
      live: "https://example.com",
      features: ["Data Visualization", "Interactive Charts", "Report Generation", "Data Export", "Real-time Updates"]
    },
    {
      id: 4,
      title: "Mobile Fitness Tracker",
      description: "A responsive web application for tracking fitness activities and goals. Built with modern web technologies and PWA capabilities.",
      image: "https://via.placeholder.com/400x250/764ba2/ffffff?text=Fitness+Tracker",
      category: "mobile",
      technologies: ["React", "PWA", "LocalStorage", "CSS3", "JavaScript"],
      github: "https://github.com",
      live: "https://example.com",
      features: ["Activity Tracking", "Goal Setting", "Progress Charts", "Offline Support", "Social Sharing"]
    },
    {
      id: 5,
      title: "Portfolio Website",
      description: "A modern, responsive portfolio website built with React and Framer Motion. Features smooth animations and interactive elements.",
      image: "https://via.placeholder.com/400x250/667eea/ffffff?text=Portfolio",
      category: "web",
      technologies: ["React", "Framer Motion", "CSS3", "JavaScript", "Responsive Design"],
      github: "https://github.com",
      live: "https://example.com",
      features: ["Responsive Design", "Smooth Animations", "Interactive Elements", "Contact Form", "SEO Optimized"]
    },
    {
      id: 6,
      title: "API Development Project",
      description: "RESTful API development project showcasing backend skills with comprehensive documentation and testing.",
      image: "https://via.placeholder.com/400x250/764ba2/ffffff?text=API+Project",
      category: "data",
      technologies: ["Python", "FastAPI", "PostgreSQL", "Docker", "Swagger"],
      github: "https://github.com",
      live: "https://example.com",
      features: ["RESTful API", "Authentication", "Database Design", "API Documentation", "Unit Testing"]
    }
  ];

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Development' },
    { id: 'data', label: 'Data & Analytics' },
    { id: 'mobile', label: 'Mobile & PWA' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            A showcase of my technical skills and problem-solving abilities across various technologies
          </p>
        </motion.div>

        <motion.div
          className="project-filters"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {filters.map((filter) => (
            <motion.button
              key={filter.id}
              className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {filter.label}
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          className="projects-grid"
          layout
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              className="project-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              layout
              whileHover={{ y: -10 }}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <div className="project-links">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <FaGithub />
                    </motion.a>
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <FaExternalLinkAlt />
                    </motion.a>
                  </div>
                </div>
              </div>

              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                
                <div className="project-features">
                  <h4>Key Features:</h4>
                  <ul>
                    {project.features.slice(0, 3).map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className="project-technologies">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="projects-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3>Interested in My Work?</h3>
          <p>
            I'm always open to discussing new opportunities and exciting projects. 
            Let's create something amazing together!
          </p>
          <motion.button
            className="btn btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              const element = document.getElementById('contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Start a Project
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects; 