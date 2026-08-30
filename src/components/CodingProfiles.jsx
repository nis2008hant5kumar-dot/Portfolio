import { motion } from 'framer-motion';
import { Clock, ArrowUpRight, Code, Bot } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const CodingProfiles = () => {
  return (
    <section id="coding-profiles">
      <div className="container">
        <motion.div 
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUpVariant}
        >
          <span className="section-label">// Coding Profiles</span>
          <h2>Where I Code</h2>
          <p>Find me on these platforms</p>
        </motion.div>

        <div className="profiles-grid">
          {/* GitHub */}
          <motion.a 
            href="https://github.com/nis2008hant5kumar-dot" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="glass-card profile-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
          >
            <div className="profile-icon github-icon">
              <FaGithub size={28} />
            </div>
            <h3>GitHub</h3>
            <p className="profile-handle">@nis2008hant5kumar-dot</p>
            <span className="profile-link-btn">
              Visit Profile
              <ArrowUpRight size={14} />
            </span>
          </motion.a>

          {/* LeetCode */}
          <motion.a 
            href="https://leetcode.com/u/Nis2008Pd5"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card profile-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
            transition={{ delay: 0.1 }}
          >
            <div className="profile-icon leetcode-icon">
              <span style={{fontWeight: 800, fontSize: '1.3rem'}}>LC</span>
            </div>
            <h3>LeetCode</h3>
            <p className="profile-handle">@Nis2008Pd5</p>
            <span className="profile-link-btn">
              Visit Profile
              <ArrowUpRight size={14} />
            </span>
          </motion.a>

          {/* CodeChef */}
          <motion.div 
            className="glass-card profile-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
            transition={{ delay: 0.2 }}
          >
            <div className="profile-icon codechef-icon">
              <span style={{fontWeight: 800, fontSize: '1.3rem'}}>CC</span>
            </div>
            <h3>CodeChef</h3>
            <p className="profile-handle">Coming Soon</p>
            <span className="profile-link-btn">
              Setting Up
              <Clock size={14} />
            </span>
          </motion.div>

          {/* HackerRank */}
          <motion.div 
            className="glass-card profile-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
            transition={{ delay: 0.3 }}
          >
            <div className="profile-icon hackerrank-icon">
              <span style={{fontWeight: 800, fontSize: '1.3rem'}}>HR</span>
            </div>
            <span className="profile-link-btn">
              Setting Up
              <Clock size={14} />
            </span>
          </motion.div>

          {/* VS Code */}
          <motion.div 
            className="glass-card profile-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
            transition={{ delay: 0.4 }}
          >
            <div className="profile-icon vscode-icon" style={{background: 'rgba(0, 122, 204, 0.1)', color: '#007ACC', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '50px', height: '50px', borderRadius: '12px', marginBottom: '16px'}}>
              <Code size={28} />
            </div>
            <h3>VS Code</h3>
            <p className="profile-handle">Primary Editor</p>
            <span className="profile-link-btn">
              Active Environment
              <ArrowUpRight size={14} />
            </span>
          </motion.div>

          {/* Antigravity */}
          <motion.div 
            className="glass-card profile-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
            transition={{ delay: 0.5 }}
          >
            <div className="profile-icon antigravity-icon" style={{background: 'rgba(108, 99, 255, 0.1)', color: '#6c63ff', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '50px', height: '50px', borderRadius: '12px', marginBottom: '16px'}}>
              <Bot size={28} />
            </div>
            <h3>Antigravity</h3>
            <p className="profile-handle">AI Assistant</p>
            <span className="profile-link-btn">
              Active Partner
              <ArrowUpRight size={14} />
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CodingProfiles;
