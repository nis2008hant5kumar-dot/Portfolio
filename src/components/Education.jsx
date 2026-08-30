import { motion } from 'framer-motion';
import { GraduationCap, Star, MapPin, Award } from 'lucide-react';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const Education = () => {
  return (
    <section id="education">
      <div className="container">
        <motion.div 
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUpVariant}
        >
          <span className="section-label">// Education</span>
          <h2>Academic Journey</h2>
          <p>Building a strong foundation in computer science</p>
        </motion.div>

        <div className="education-timeline">
          {/* University */}
          <motion.div 
            className="edu-item"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUpVariant}
          >
            <div className="edu-dot"></div>
            <div className="glass-card edu-card">
              <span className="edu-year">2025 — 2029</span>
              <h3>Bachelor of Technology — Computer Science Engineering</h3>
              <p className="edu-institution">Lovely Professional University, Punjab</p>
              <div className="edu-details">
                <span><GraduationCap size={16} /> B.Tech CSE</span>
                <span><Star size={16} /> CGPA: 7.6</span>
                <span><MapPin size={16} /> Punjab, India</span>
              </div>
            </div>
          </motion.div>

          {/* Senior Secondary */}
          <motion.div 
            className="edu-item"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUpVariant}
            transition={{ delay: 0.1 }}
          >
            <div className="edu-dot"></div>
            <div className="glass-card edu-card">
              <span className="edu-year">2023 — 2025</span>
              <h3>Senior Secondary (Class XII) — Science</h3>
              <p className="edu-institution">Uchch Madhyamik Vidyalay</p>
              <div className="edu-details">
                <span><Award size={16} /> Percentage: 81%</span>
                <span><MapPin size={16} /> Bihar, Samastipur - 848125</span>
              </div>
            </div>
          </motion.div>

          {/* Secondary */}
          <motion.div 
            className="edu-item"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUpVariant}
            transition={{ delay: 0.2 }}
          >
            <div className="edu-dot"></div>
            <div className="glass-card edu-card">
              <span className="edu-year">2021 — 2023</span>
              <h3>Secondary (Class X)</h3>
              <p className="edu-institution">Gurukul Senior Secondary School</p>
              <div className="edu-details">
                <span><Award size={16} /> Percentage: 79%</span>
                <span><MapPin size={16} /> Bihar, Samastipur - 808104</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;
