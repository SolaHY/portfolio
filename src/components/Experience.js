import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaGraduationCap, FaUsers, FaCode } from 'react-icons/fa';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      icon: <FaUsers />,
      title: "Senior Developer & Career Coach",
      company: "Tech Solutions Inc.",
      period: "2022 - Present",
      location: "Brisbane, Australia",
      description: "Leading development teams while mentoring junior developers. Helping new employees create career paths and develop essential skills for success in the tech industry.",
      achievements: [
        "Mentored 20+ junior developers to successful career transitions",
        "Led 5 major web development projects using PHP, Java, and Python",
        "Implemented agile methodologies improving team productivity by 30%",
        "Conducted technical interviews and career development workshops"
      ],
      skills: ["PHP", "Java", "Python", "Mentoring", "Team Leadership", "Agile"]
    },
    {
      icon: <FaCode />,
      title: "Full-Stack Web Developer",
      company: "Digital Innovations Ltd.",
      period: "2020 - 2022",
      location: "Tokyo, Japan",
      description: "Developed and maintained web applications using modern technologies. Collaborated with cross-functional teams to deliver high-quality solutions.",
      achievements: [
        "Built 10+ responsive web applications using HTML, CSS, and JavaScript",
        "Developed RESTful APIs using PHP and Java",
        "Optimized database queries improving performance by 40%",
        "Collaborated with UI/UX designers to implement user-friendly interfaces"
      ],
      skills: ["HTML/CSS", "JavaScript", "PHP", "MySQL", "REST APIs", "Git"]
    },
    {
      icon: <FaBriefcase />,
      title: "Junior Developer",
      company: "StartupTech",
      period: "2019 - 2020",
      location: "Tokyo, Japan",
      description: "Started my professional journey as a junior developer, learning the fundamentals of web development and software engineering practices.",
      achievements: [
        "Developed frontend components using HTML, CSS, and JavaScript",
        "Assisted in backend development using PHP and Python",
        "Participated in code reviews and team meetings",
        "Learned version control and collaborative development practices"
      ],
      skills: ["HTML", "CSS", "JavaScript", "PHP", "Python", "Git"]
    }
  ];

  const education = [
    {
      icon: <FaGraduationCap />,
      degree: "Bachelor of Computer Science",
      school: "Tokyo University of Technology",
      period: "2015 - 2019",
      description: "Studied computer science fundamentals, software engineering, and web development technologies."
    }
  ];

  return (
    <section id="experience" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Experience & Education</h2>
          <p className="section-subtitle">
            My professional journey from junior developer to senior developer and career coach
          </p>
        </motion.div>

        <div className="experience-content">
          <div className="experience-section">
            <motion.h3
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              Work Experience
            </motion.h3>
            
            <div className="timeline">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  className="timeline-item"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="timeline-marker">
                    <div className="marker-icon">
                      {exp.icon}
                    </div>
                  </div>
                  
                  <div className="timeline-content">
                    <div className="experience-header">
                      <h4>{exp.title}</h4>
                      <div className="experience-meta">
                        <span className="company">{exp.company}</span>
                        <span className="period">{exp.period}</span>
                        <span className="location">{exp.location}</span>
                      </div>
                    </div>
                    
                    <p className="experience-description">{exp.description}</p>
                    
                    <div className="achievements">
                      <h5>Key Achievements:</h5>
                      <ul>
                        {exp.achievements.map((achievement, idx) => (
                          <li key={idx}>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="skills-used">
                      {exp.skills.map((skill, idx) => (
                        <span key={idx} className="skill-tag">{skill}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="education-section">
            <motion.h3
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              Education
            </motion.h3>
            
            {education.map((edu, index) => (
              <motion.div
                key={index}
                className="education-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="education-icon">
                  {edu.icon}
                </div>
                <div className="education-content">
                  <h4>{edu.degree}</h4>
                  <p className="school">{edu.school}</p>
                  <p className="period">{edu.period}</p>
                  <p className="description">{edu.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          className="experience-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3>Ready to Bring My Experience to Your Team?</h3>
          <p>
            I'm excited to contribute my technical skills, coaching experience, and international perspective to help your organization grow.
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
            Let's Discuss Opportunities
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience; 