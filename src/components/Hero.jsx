import { Typewriter } from 'react-simple-typewriter';
import { motion } from 'framer-motion';
import { Download, Eye, Send, Mail, Phone } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import ParticleBackground from './ParticleBackground';

const Hero = () => {
  return (
    <section id="hero">
      {/* Background Effects */}
      <div className="hero-bg">
        <ParticleBackground />
        <div className="hero-glow hero-glow-1"></div>
        <div className="hero-glow hero-glow-2"></div>
        <div className="hero-glow hero-glow-3"></div>
      </div>

      <div className="hero-content">
        {/* Text Side */}
        <motion.div 
          className="hero-text"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="hero-greeting">
            <span className="wave">👋</span>
            <span className="code-font">Hello, I'm</span>
          </p>
          <h1 className="hero-name">
            Nishant <span className="highlight">Kumar</span>
          </h1>
          <div className="hero-title-wrapper">
            <span className="hero-title-prefix">I'm a</span>
            <span className="hero-typed-text">
              <Typewriter
                words={[
                  'Computer Science Student',
                  'Aspiring Software Engineer',
                  'Web Developer',
                  'AI Enthusiast',
                  'IoT Developer'
                ]}
                loop={true}
                cursor
                cursorStyle='|'
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1000}
              />
            </span>
          </div>
          <p className="hero-description">
            I build innovative technology solutions — from IoT safety systems to web applications — while pursuing B.Tech in Computer Science at Lovely Professional University.
          </p>
          <div className="hero-buttons">
            <a href="/assets/Nishant_Kumar_Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <Eye size={18} />
              View Resume
            </a>
            <a href="/assets/Nishant_Kumar_Resume.pdf" download="Nishant_Kumar_Resume.pdf" className="btn btn-outline">
              <Download size={18} />
              Download Resume
            </a>
            <a href="#contact" className="btn btn-outline">
              <Send size={18} />
              Let's Connect
            </a>
          </div>
          <div className="hero-socials">
            <a href="https://github.com/nis2008hant5kumar-dot" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub size={20} />
            </a>
            <a href="https://www.linkedin.com/in/nishant-kumar-323937381" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin size={20} />
            </a>
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=nishantkumarpoddar6@gmail.com" target="_blank" rel="noopener noreferrer" aria-label="Gmail">
              <Mail size={20} />
            </a>
            <a href="tel:+919060950094" aria-label="Phone">
              <Phone size={20} />
            </a>
          </div>
        </motion.div>

        {/* Profile Image */}
        <motion.div 
          className="hero-image-wrapper"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="hero-image-container">
            <div className="hero-image-ring-2"></div>
            <div className="hero-image-ring"></div>
            <div className="hero-image-glow"></div>
            <img src="/assets/profile.jpg" alt="Nishant Kumar" className="hero-image" />
          </div>
          <div className="hero-status">
            <span className="status-dot"></span>
            Open to opportunities
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
