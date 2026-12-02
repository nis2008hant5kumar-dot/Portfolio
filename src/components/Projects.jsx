import { motion } from 'framer-motion';
import { Code2, Database, ExternalLink, Search } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const projectsData = [
  {
    title: 'Smart Sentinel Node System',
    emoji: '⚡',
    categories: [
      { label: 'IoT', variant: 'iot' },
      { label: 'Safety', style: { background: 'rgba(245,158,11,0.1)', color: '#f59e0b', border: '1px solid rgba(245,158,11,0.2)' } }
    ],
    description:
      'Developed an IoT-based intelligent electrical safety and monitoring system designed to prevent hazards caused by prolonged overload conditions. Features real-time current and voltage monitoring with automatic overload detection.',
    tech: ['Embedded Systems', 'IoT', 'Sensors', 'Firebase', 'C/C++'],
    githubUrl: 'https://github.com/nis2008hant5kumar-dot',
    liveUrl: 'https://smart-sentinel-node-system.vercel.app/',
    liveExternal: true
  },
  {
    title: 'Personal Portfolio Website',
    emoji: '🌐',
    categories: [
      { label: 'Web', variant: 'web' },
      { label: 'Portfolio', variant: 'purple' }
    ],
    description:
      'Designed and developed a responsive portfolio website showcasing projects, technical skills, and academic achievements. Features modern design with glassmorphism, animations, and mobile-first responsive layout.',
    tech: ['React', 'Framer Motion', 'Vite', 'Responsive'],
    githubUrl: 'https://github.com/nis2008hant5kumar-dot',
    liveUrl: '#',
    liveExternal: false
  },
  {
    title: 'CodeCanvas',
    Icon: Code2,
    accentClass: 'accent-blue-purple',
    categories: [
      { label: 'DSA', variant: 'web' },
      { label: 'VISUALIZATION', variant: 'purple' },
      { label: 'EDUCATION', variant: 'iot' }
    ],
    description:
      'An interactive Data Structures and Algorithms visualization platform that helps students understand algorithms through animations, step-by-step execution, pseudocode, and C++ code.',
    tech: ['React', 'Vite', 'JavaScript', 'CSS', 'C++'],
    liveUrl: 'https://code-canvas-nu-tawny.vercel.app/',
    liveExternal: true
  },
  {
    title: 'StoreBet',
    Icon: Database,
    accentClass: 'accent-cyan-blue',
    categories: [
      { label: 'WEB', variant: 'iot' },
      { label: 'STORAGE', variant: 'web' },
      { label: 'FIREBASE', variant: 'purple' }
    ],
    description:
      'A web-based personal storage platform designed to help users securely manage and organize their digital content with user authentication, cloud database integration, and a user-friendly interface.',
    tech: ['React', 'Firebase Authentication', 'Cloud Firestore', 'JavaScript', 'Vite'],
    liveUrl: 'https://storebet.vercel.app/',
    liveExternal: true
  },
  {
    title: 'CampusFind',
    Icon: Search,
    accentClass: 'accent-purple-cyan',
    categories: [
      { label: 'WEB', variant: 'purple' },
      { label: 'AI', variant: 'iot' },
      { label: 'LOST & FOUND', variant: 'web' }
    ],
    description:
      'An AI-powered campus Lost & Found platform designed to help students, teachers, staff, security personnel, and visitors report, search for, and recover lost items using image and text matching.',
    tech: ['React', 'Vite', 'Node.js', 'Express.js', 'PostgreSQL', 'AI Matching'],
    liveUrl: 'https://campus-find-p8iw.vercel.app/',
    liveExternal: true
  }
];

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
          {projectsData.map((project, index) => {
            const IconComponent = project.Icon;

            return (
              <motion.div
                key={project.title}
                className="glass-card project-card"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUpVariant}
                transition={{ delay: index * 0.1 }}
              >
                <div className={`project-image-placeholder ${project.accentClass || ''}`}>
                  {IconComponent ? (
                    <div className="project-icon-badge" aria-hidden="true">
                      <IconComponent size={34} strokeWidth={1.9} />
                    </div>
                  ) : (
                    <span>{project.emoji}</span>
                  )}
                </div>

                <div className="project-body">
                  <div className="project-tag-row">
                    {project.categories.map((cat) => (
                      <span
                        key={cat.label}
                        className={`project-type-tag ${cat.variant || ''}`}
                        style={cat.style}
                      >
                        {cat.label}
                      </span>
                    ))}
                  </div>

                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="project-tech">
                    {project.tech.map((item) => (
                      <span key={item} className="tag">
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="project-links">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        <FaGithub size={16} />
                        Source Code
                      </a>
                    )}
                    <a
                      href={project.liveUrl}
                      {...(project.liveExternal
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="project-link"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
