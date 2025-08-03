import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaDatabase, FaTools, FaCloud } from 'react-icons/fa';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      icon: <FaCode />,
      title: "Frontend Development",
      skills: [
        { name: "HTML5", level: 95 },
        { name: "CSS3", level: 90 },
        { name: "JavaScript", level: 85 },
        { name: "React", level: 80 },
        { name: "Bootstrap", level: 85 }
      ]
    },
    {
      icon: <FaDatabase />,
      title: "Backend Development",
      skills: [
        { name: "PHP", level: 90 },
        { name: "Java", level: 85 },
        { name: "Python", level: 80 },
        { name: "MySQL", level: 85 },
        { name: "RESTful APIs", level: 80 }
      ]
    },
    {
      icon: <FaTools />,
      title: "Tools & Technologies",
      skills: [
        { name: "Git", level: 90 },
        { name: "Docker", level: 75 },
        { name: "VS Code", level: 95 },
        { name: "Agile/Scrum", level: 85 },
        { name: "JIRA", level: 80 }
      ]
    },
    {
      icon: <FaCloud />,
      title: "Soft Skills",
      skills: [
        { name: "Team Leadership", level: 90 },
        { name: "Mentoring", level: 95 },
        { name: "Problem Solving", level: 90 },
        { name: "Communication", level: 85 },
        { name: "Project Management", level: 80 }
      ]
    }
  ];

  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Skills & Expertise</h2>
          <p className="section-subtitle">
            A comprehensive skill set combining technical expertise with leadership and mentoring capabilities
          </p>
        </motion.div>

        <div className="skills-grid">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              className="skill-category"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="category-header">
                <div className="category-icon">
                  {category.icon}
                </div>
                <h3>{category.title}</h3>
              </div>
              
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    className="skill-item"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: (categoryIndex * 0.1) + (skillIndex * 0.05) }}
                    viewport={{ once: true }}
                  >
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <motion.div
                        className="skill-progress"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: (categoryIndex * 0.1) + (skillIndex * 0.05) + 0.3 }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="skills-summary"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="summary-card">
            <h3>Why Choose Me?</h3>
            <div className="summary-points">
              <div className="summary-point">
                <span className="point-icon">🎯</span>
                <div>
                  <h4>Proven Track Record</h4>
                  <p>Successfully delivered 15+ projects across various technologies</p>
                </div>
              </div>
              <div className="summary-point">
                <span className="point-icon">👥</span>
                <div>
                  <h4>Team Player</h4>
                  <p>Experienced in mentoring and leading development teams</p>
                </div>
              </div>
              <div className="summary-point">
                <span className="point-icon">🌏</span>
                <div>
                  <h4>Global Perspective</h4>
                  <p>International experience brings diverse problem-solving approaches</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills; 