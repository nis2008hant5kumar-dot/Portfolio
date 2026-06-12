import { motion } from 'framer-motion';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const About = () => {
  return (
    <section id="about">
      <div className="container">
        <motion.div 
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUpVariant}
        >
          <span className="section-label">// About Me</span>
          <h2>Who I Am</h2>
          <p>Driven by curiosity, powered by code</p>
        </motion.div>

        <div className="about-grid">
          {/* Left: Introduction */}
          <motion.div 
            className="about-intro"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUpVariant}
          >
            <p className="about-text">
              I'm <span className="highlight-text">Nishant Kumar</span>, a motivated B.Tech Computer Science Engineering student at 
              <span className="highlight-text"> Lovely Professional University, Punjab</span>, specializing in Artificial Intelligence and Machine Learning.
            </p>
            <p className="about-text">
              I'm passionate about building software solutions that solve real-world problems. From developing 
              <span className="highlight-text"> IoT-based safety systems</span> to creating responsive web applications, 
              I love turning ideas into impactful technology.
            </p>
            <p className="about-text">
              Currently focused on expanding my expertise in software engineering, AI applications, web technologies, and intelligent automation systems. I believe in continuous learning and contributing to meaningful projects.
            </p>

            <div className="about-stats">
              <div className="stat-box">
                <div className="stat-number">7.6</div>
                <div className="stat-label">CGPA</div>
              </div>
              <div className="stat-box">
                <div className="stat-number">2+</div>
                <div className="stat-label">Projects</div>
              </div>
              <div className="stat-box">
                <div className="stat-number">4+</div>
                <div className="stat-label">Certifications</div>
              </div>
            </div>
          </motion.div>

          {/* Right: Details */}
          <div className="about-details">
            <motion.div 
              className="glass-card about-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUpVariant}
              transition={{ delay: 0.1 }}
            >
              <h4><span className="icon">🎯</span> Career Objective</h4>
              <p>To build innovative technology solutions that solve real-world problems while continuously developing expertise in software engineering, AI, web technologies, and intelligent automation systems.</p>
            </motion.div>
            
            <motion.div 
              className="glass-card about-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUpVariant}
              transition={{ delay: 0.2 }}
            >
              <h4><span className="icon">💡</span> Interests</h4>
              <ul>
                <li>Artificial Intelligence</li>
                <li>IoT Systems</li>
                <li>Web Development</li>
                <li>Problem Solving</li>
                <li>Embedded Systems</li>
                <li>Machine Learning</li>
              </ul>
            </motion.div>

            <motion.div 
              className="glass-card about-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUpVariant}
              transition={{ delay: 0.3 }}
            >
              <h4><span className="icon">💪</span> Strengths</h4>
              <ul>
                <li>Quick Learner</li>
                <li>Team Collaboration</li>
                <li>Communication</li>
                <li>Self-Motivated</li>
                <li>Adaptability</li>
                <li>Problem Solving</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
