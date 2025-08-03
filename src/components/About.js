import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaUsers, FaGlobe, FaCode } from 'react-icons/fa';
import './About.css';

const About = () => {
  const features = [
    {
      icon: <FaCode />,
      title: "Full-Stack Development",
      description: "Experienced in both frontend and backend technologies including PHP, Java, Python, and modern web frameworks."
    },
    {
      icon: <FaUsers />,
      title: "Career Coaching",
      description: "Currently mentoring new developers, helping them navigate their career paths and develop essential skills."
    },
    {
      icon: <FaGlobe />,
      title: "International Experience",
      description: "Originally from Japan, bringing unique cultural perspective and global mindset to development teams."
    },
    {
      icon: <FaGraduationCap />,
      title: "Continuous Learning",
      description: "Passionate about staying current with latest technologies and sharing knowledge with the community."
    }
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            A passionate web developer and career coach with a unique blend of technical expertise and mentoring experience
          </p>
        </motion.div>

        <div className="about-content">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3>My Journey</h3>
            <p>
              I'm a dedicated web developer with extensive experience in PHP, HTML, CSS, Java, and Python. 
              My journey in technology has evolved beyond just coding - I've discovered a passion for helping 
              others grow in their careers.
            </p>
            <p>
              Currently, I serve as a career coach and mentor, guiding new developers as they navigate their 
              professional paths. This role has given me unique insights into what makes successful developers 
              and how to build strong, collaborative teams.
            </p>
            <p>
              Originally from Japan, I bring a global perspective to my work. I'm now seeking opportunities 
              in Brisbane, where I hope to contribute my technical skills, coaching experience, and cultural 
              diversity to innovative teams.
            </p>

            <div className="about-stats">
              <div className="stat">
                <span className="stat-number">5+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat">
                <span className="stat-number">20+</span>
                <span className="stat-label">Developers Mentored</span>
              </div>
              <div className="stat">
                <span className="stat-number">15+</span>
                <span className="stat-label">Projects Completed</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about-features"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="features-grid">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="feature-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <div className="feature-icon">
                    {feature.icon}
                  </div>
                  <h4>{feature.title}</h4>
                  <p>{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          className="about-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <h3>Ready to Work Together?</h3>
          <p>
            Whether you need a skilled developer for your project or a mentor for your team, 
            I'm here to help you achieve your goals.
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
            Let's Connect
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default About; 