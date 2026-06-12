import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const Projects = () => {
  return (
    <section id="projects">
      <div className="container">
        <motion.div 
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUpVariant}
        >
          <span className="section-label">// Projects</span>
          <h2>Featured Work</h2>
          <p>Things I've built that I'm proud of</p>
        </motion.div>

        <div className="projects-grid">
          {/* Project 1 */}
          <motion.div 
            className="glass-card project-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
          >
            <div className="project-image-placeholder">
              <span>⚡</span>
            </div>
            <div className="project-body">
              <div className="project-tag-row">
                <span className="project-type-tag iot">IoT</span>
                <span className="project-type-tag" style={{background: 'rgba(245,158,11,0.1)', color: '#f59e0b', border: '1px solid rgba(245,158,11,0.2)'}}>Safety</span>
              </div>
              <h3>Smart Sentinel Node System</h3>
              <p>
                Developed an IoT-based intelligent electrical safety and monitoring system designed to prevent hazards caused by prolonged overload conditions. Features real-time current and voltage monitoring with automatic overload detection.
              </p>
              <div className="project-tech">
                <span className="tag">Embedded Systems</span>
                <span className="tag">IoT</span>
                <span className="tag">Sensors</span>
                <span className="tag">Firebase</span>
                <span className="tag">C/C++</span>
              </div>
              <div className="project-links">
                <a href="https://github.com/nis2008hant5kumar-dot" target="_blank" rel="noopener noreferrer" className="project-link">
                  <FaGithub size={16} />
                  Source Code
                </a>
                <a href="https://smart-sentinel-node-system.vercel.app/" target="_blank" rel="noopener noreferrer" className="project-link">
                  <ExternalLink size={16} />
                  Live Demo
                </a>
              </div>
            </div>
          </motion.div>

          {/* Project 2 */}
          <motion.div 
            className="glass-card project-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
            transition={{ delay: 0.1 }}
          >
            <div className="project-image-placeholder">
              <span>🌐</span>
            </div>
            <div className="project-body">
              <div className="project-tag-row">
                <span className="project-type-tag web">Web</span>
                <span className="project-type-tag" style={{background: 'rgba(108,99,255,0.1)', color: '#a78bfa', border: '1px solid rgba(108,99,255,0.2)'}}>Portfolio</span>
              </div>
              <h3>Personal Portfolio Website</h3>
              <p>
                Designed and developed a responsive portfolio website showcasing projects, technical skills, and academic achievements. Features modern design with glassmorphism, animations, and mobile-first responsive layout.
              </p>
              <div className="project-tech">
                <span className="tag">React</span>
                <span className="tag">Framer Motion</span>
                <span className="tag">Vite</span>
                <span className="tag">Responsive</span>
              </div>
              <div className="project-links">
                <a href="https://github.com/nis2008hant5kumar-dot" target="_blank" rel="noopener noreferrer" className="project-link">
                  <FaGithub size={16} />
                  Source Code
                </a>
                <a href="#" className="project-link">
                  <ExternalLink size={16} />
                  Live Demo
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
