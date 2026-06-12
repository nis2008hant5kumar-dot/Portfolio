import { motion } from 'framer-motion';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const Experience = () => {
  return (
    <section id="experience">
      <div className="container">
        <motion.div 
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUpVariant}
        >
          <span className="section-label">// Experience</span>
          <h2>Professional Journey</h2>
          <p>Growing through hands-on learning</p>
        </motion.div>

        <div className="experience-container">
          <div className="exp-timeline">
            {/* Self-Directed Learning */}
            <motion.div 
              className="exp-item"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUpVariant}
            >
              <div className="exp-dot"></div>
              <div className="glass-card exp-card">
                <p className="exp-role">Self-Directed Project Development</p>
                <p className="exp-company">Independent Learning</p>
                <p className="exp-duration">2025 — Present</p>
                <p className="exp-desc">
                  Actively building real-world projects in IoT and web development. Developed the Smart Sentinel Node System — an IoT-based electrical safety monitoring solution. Continuously learning new technologies and applying them to practical solutions.
                </p>
              </div>
            </motion.div>

            {/* Technical Learning */}
            <motion.div 
              className="exp-item"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUpVariant}
              transition={{ delay: 0.1 }}
            >
              <div className="exp-dot"></div>
              <div className="glass-card exp-card">
                <p className="exp-role">Technical Learning & Certifications</p>
                <p className="exp-company">Multiple Platforms</p>
                <p className="exp-duration">2025 — Present</p>
                <p className="exp-desc">
                  Completed multiple certifications from Infosys Springboard, Saylor Academy, and UniAthena in areas including Introduction to AI, Python programming, and leadership. Actively participating in online learning to strengthen technical foundations.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
