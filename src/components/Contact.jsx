import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const Contact = () => {
  return (
    <section id="contact">
      <div className="container">
        <motion.div 
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUpVariant}
        >
          <span className="section-label">// Get In Touch</span>
          <h2>Let's Work Together</h2>
          <p>Have a project in mind? Let's connect!</p>
        </motion.div>

        <div className="contact-grid">
          {/* Contact Info */}
          <motion.div 
            className="contact-info"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUpVariant}
          >
            <h3>Reach Out To Me</h3>
            <p>
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out!
            </p>
            <div className="contact-items">
              <div className="contact-item">
                <div className="contact-icon">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="contact-label">Gmail</p>
                  <p className="contact-value">
                    <a href="mailto:nis2008hant5kumar@gmail.com" target="_blank" rel="noopener noreferrer">nis2008hant5kumar@gmail.com</a>
                  </p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="contact-label">Phone</p>
                  <p className="contact-value">
                    <a href="tel:+919006905094">+91 9006905094</a>
                  </p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="contact-label">Location</p>
                  <p className="contact-value">
                    <a href="https://maps.app.goo.gl/smS4dt1VAD2fFApH9?g_st=ac" target="_blank" rel="noopener noreferrer">Muzaffarpur, Bihar, India</a>
                  </p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">
                  <FaLinkedin size={20} />
                </div>
                <div>
                  <p className="contact-label">LinkedIn</p>
                  <p className="contact-value">
                    <a href="https://www.linkedin.com/in/nishant-kumar-323937381" target="_blank" rel="noopener noreferrer">Nishant Kumar</a>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            className="glass-card contact-form-wrapper"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUpVariant}
            transition={{ delay: 0.1 }}
          >
            <form className="contact-form" id="contact-form" action="https://formsubmit.co/nis2008hant5kumar@gmail.com" method="POST">
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input type="text" id="name" name="name" placeholder="Nishant Kumar" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Your Email</label>
                  <input type="email" id="email" name="email" placeholder="hello@example.com" required />
                </div>
              </div>
              <div className="form-group" style={{marginTop: '16px'}}>
                <label htmlFor="subject">Subject</label>
                <input type="text" id="subject" name="subject" placeholder="Project Collaboration" required />
              </div>
              <div className="form-group" style={{marginTop: '16px'}}>
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" placeholder="Tell me about your project..." required></textarea>
              </div>
              <div className="form-submit">
                <button type="submit" className="btn btn-primary">
                  <Send size={18} />
                  Send Message
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
