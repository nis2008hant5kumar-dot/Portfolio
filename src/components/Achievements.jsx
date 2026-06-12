import { motion } from 'framer-motion';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const Achievements = () => {
  return (
    <section id="achievements">
      <div className="container">
        <motion.div 
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUpVariant}
        >
          <span className="section-label">// Achievements</span>
          <h2>Milestones & Awards</h2>
          <p>Moments that define my journey</p>
        </motion.div>

        <div className="achievements-grid">
          <motion.div 
            className="glass-card achievement-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
          >
            <span className="achievement-icon">🏆</span>
            <h3>Top 3 in School Academics</h3>
            <p>Ranked among the top 3 students in school academics, demonstrating consistent academic excellence and dedication to learning.</p>
          </motion.div>

          <motion.div 
            className="glass-card achievement-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
            transition={{ delay: 0.1 }}
          >
            <span className="achievement-icon">⚡</span>
            <h3>Real-World IoT Project</h3>
            <p>Successfully developed and deployed the Smart Sentinel Node System — a real-world IoT safety project addressing electrical hazard prevention.</p>
          </motion.div>

          <motion.div 
            className="glass-card achievement-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
            transition={{ delay: 0.2 }}
          >
            <span className="achievement-icon">📚</span>
            <h3>Continuous Technical Learning</h3>
            <p>Actively participating in technical learning, project development, and earning professional certifications across multiple platforms.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
