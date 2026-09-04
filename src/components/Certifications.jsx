import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const Certifications = () => {
  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <section id="certifications">
      <div className="container">
        <motion.div 
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUpVariant}
        >
          <span className="section-label">// Certifications</span>
          <h2>Professional Certifications</h2>
          <p>Validated knowledge through recognized platforms</p>
        </motion.div>

        <div className="certs-grid">
          {/* Cert 1 */}
          <motion.div 
            className="glass-card cert-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
          >
            <div className="cert-image-wrapper" onClick={() => setSelectedImg('/assets/cert-infosys.jpg')} style={{cursor: 'pointer'}}>
              <img src="/assets/cert-infosys.jpg" alt="Infosys Springboard" loading="lazy" />
              <div className="cert-image-overlay"></div>
            </div>
            <div className="cert-body">
              <p className="cert-issuer">Infosys Springboard</p>
              <h3>Introduction to Artificial Intelligence</h3>
              <p className="cert-date">February 2026</p>
            </div>
          </motion.div>

          {/* Cert 2 */}
          <motion.div 
            className="glass-card cert-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
            transition={{ delay: 0.1 }}
          >
            <div className="cert-image-wrapper" onClick={() => setSelectedImg('/assets/cert-uniathena.jpg')} style={{cursor: 'pointer'}}>
              <img src="/assets/cert-uniathena.jpg" alt="UniAthena" loading="lazy" />
              <div className="cert-image-overlay"></div>
            </div>
            <div className="cert-body">
              <p className="cert-issuer">UniAthena (Cambridge)</p>
              <h3>Basics of Motivation and Leadership</h3>
              <p className="cert-date">November 2025</p>
            </div>
          </motion.div>

          {/* Cert 3 */}
          <motion.div 
            className="glass-card cert-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
            transition={{ delay: 0.2 }}
          >
            <div className="cert-image-wrapper" onClick={() => setSelectedImg('/assets/cert-saylor.jpg')} style={{cursor: 'pointer'}}>
              <img src="/assets/cert-saylor.jpg" alt="Saylor Academy" loading="lazy" />
              <div className="cert-image-overlay"></div>
            </div>
            <div className="cert-body">
              <p className="cert-issuer">Saylor Academy</p>
              <h3>ESL002: Intermediate English</h3>
              <p className="cert-date">February 2026 · Grade: 85.19%</p>
            </div>
          </motion.div>

          {/* Cert 4 - Python Course Page 1 */}
          <motion.div 
            className="glass-card cert-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
            transition={{ delay: 0.3 }}
          >
            <div className="cert-image-wrapper" onClick={() => setSelectedImg('/assets/cert-python-1.jpg')} style={{cursor: 'pointer'}}>
              <img src="/assets/cert-python-1.jpg" alt="Saylor Academy CS105 Page 1" loading="lazy" onError={(e) => { e.target.src = 'https://via.placeholder.com/600x400?text=Please+add+cert-python-1.jpg+to+public/assets' }} />
              <div className="cert-image-overlay"></div>
            </div>
            <div className="cert-body">
              <p className="cert-issuer">Saylor Academy</p>
              <h3>CS105: Introduction to Python</h3>
              <p className="cert-date">September 2026</p>
            </div>
          </motion.div>

          {/* Cert 4.5 - Python Course Page 2 */}
          <motion.div 
            className="glass-card cert-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
            transition={{ delay: 0.35 }}
          >
            <div className="cert-image-wrapper" onClick={() => setSelectedImg('/assets/cert-python-2.jpg')} style={{cursor: 'pointer'}}>
              <img src="/assets/cert-python-2.jpg" alt="Saylor Academy CS105 Page 2" loading="lazy" onError={(e) => { e.target.src = 'https://via.placeholder.com/600x400?text=Please+add+cert-python-2.jpg+to+public/assets' }} />
              <div className="cert-image-overlay"></div>
            </div>
            <div className="cert-body">
              <p className="cert-issuer">Saylor Academy</p>
              <h3>CS105: Introduction to Python (Details)</h3>
              <p className="cert-date">Grade: 96.00% · 41 Hours</p>
            </div>
          </motion.div>
          {/* Cert 5 */}
          <motion.div 
            className="glass-card cert-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
            transition={{ delay: 0.4 }}
          >
            <div className="cert-image-wrapper" onClick={() => setSelectedImg('/assets/NaukriCampus_Certificate_Participation (1)_page-0001 (1).jpg')} style={{cursor: 'pointer'}}>
              <img src="/assets/NaukriCampus_Certificate_Participation (1)_page-0001 (1).jpg" alt="Naukri Campus Certificate" loading="lazy" onError={(e) => { e.target.src = 'https://via.placeholder.com/600x400?text=Please+add+cert-naukri.jpg+to+public/assets' }} />
              <div className="cert-image-overlay"></div>
            </div>
            <div className="cert-body">
              <p className="cert-issuer">Naukri Campus</p>
              <h3>Codequezt #32 - Coding Challenge</h3>
              <p className="cert-date">July 2026</p>
            </div>
          </motion.div>

          {/* Cert 6 */}
          <motion.div 
            className="glass-card cert-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
            transition={{ delay: 0.5 }}
          >
            <div className="cert-image-wrapper" onClick={() => setSelectedImg('/assets/CDP_UMS_CERTIFICATE_page-0001.jpg')} style={{cursor: 'pointer'}}>
              <img src="/assets/CDP_UMS_CERTIFICATE_page-0001.jpg" alt="LPU Certificate" loading="lazy" onError={(e) => { e.target.src = 'https://via.placeholder.com/600x400?text=Please+add+cert-lpu.jpg+to+public/assets' }} />
              <div className="cert-image-overlay"></div>
            </div>
            <div className="cert-body">
              <p className="cert-issuer">Lovely Professional University</p>
              <h3>Community Development Project Bonafide</h3>
              <p className="cert-date">June-July 2026</p>
            </div>
          </motion.div>

          {/* Cert 7 */}
          <motion.div 
            className="glass-card cert-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
            transition={{ delay: 0.6 }}
          >
            <div className="cert-image-wrapper" onClick={() => setSelectedImg('/assets/C_Programing_Certificate_page-0001.jpg')} style={{cursor: 'pointer'}}>
              <img src="/assets/C_Programing_Certificate_page-0001.jpg" alt="neoColab Certificate" loading="lazy" onError={(e) => { e.target.src = 'https://via.placeholder.com/600x400?text=Please+add+cert-neocolab.jpg+to+public/assets' }} />
              <div className="cert-image-overlay"></div>
            </div>
            <div className="cert-body">
              <p className="cert-issuer">neoColab</p>
              <h3>Computer Programming</h3>
              <p className="cert-date">May 2026</p>
            </div>
          </motion.div>

          {/* Cert 8 */}
          <motion.div 
            className="glass-card cert-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariant}
            transition={{ delay: 0.7 }}
          >
            <div className="cert-image-wrapper" onClick={() => setSelectedImg('/assets/Nishant Kumar_FormId_28206204_Internship_Certificate_page-0001.jpg')} style={{cursor: 'pointer'}}>
              <img src="/assets/Nishant Kumar_FormId_28206204_Internship_Certificate_page-0001.jpg" alt="Bleep Certificate" loading="lazy" onError={(e) => { e.target.src = 'https://via.placeholder.com/600x400?text=Please+add+cert-bleep.jpg+to+public/assets' }} />
              <div className="cert-image-overlay"></div>
            </div>
            <div className="cert-body">
              <p className="cert-issuer">Bleep</p>
              <h3>Marketing Intern</h3>
              <p className="cert-date">July 2026</p>
            </div>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {selectedImg && (
          <motion.div 
            className="image-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImg(null)}
          >
            <motion.div 
              className="image-modal-content"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="image-modal-close" onClick={() => setSelectedImg(null)}>×</button>
              <img src={selectedImg} alt="Certificate Full Size" onError={(e) => { e.target.src = 'https://via.placeholder.com/800x600?text=Image+File+Not+Found+in+/assets/' }} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certifications;
