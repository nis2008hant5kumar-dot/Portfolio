import { motion } from 'framer-motion';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const skillBarVariant = {
  hidden: { width: 0 },
  visible: (width) => ({
    width: width,
    transition: { duration: 1.5, ease: "easeInOut", delay: 0.3 }
  })
};

const Skills = () => {
  const categories = [
    {
      title: "Programming Languages",
      icon: "💻",
      iconClass: "prog",
      barClass: "prog-bar",
      skills: [
        { name: "C Programming", percent: "75%" },
        { name: "Python", percent: "60%" },
        { name: "JavaScript", percent: "55%" }
      ]
    },
    {
      title: "Web Development",
      icon: "🌐",
      iconClass: "web",
      barClass: "web-bar",
      skills: [
        { name: "HTML5", percent: "85%" },
        { name: "CSS3", percent: "80%" },
        { name: "Responsive Design", percent: "75%" }
      ]
    },
    {
      title: "Databases & Backend",
      icon: "🗄️",
      iconClass: "db",
      barClass: "db-bar",
      skills: [
        { name: "Firebase", percent: "60%" },
        { name: "SQL Basics", percent: "45%" }
      ]
    },
    {
      title: "Tools & Platforms",
      icon: "🛠️",
      iconClass: "tools",
      barClass: "tools-bar",
      skills: [
        { name: "VS Code", percent: "85%" },
        { name: "Git & GitHub", percent: "70%" },
        { name: "ChatGPT & AI Tools", percent: "80%" },
        { name: "Canva", percent: "65%" }
      ]
    },
    {
      title: "Core Subjects",
      icon: "📚",
      iconClass: "core",
      barClass: "core-bar",
      skills: [
        { name: "Data Structures & Algorithms", percent: "60%" },
        { name: "IoT Fundamentals", percent: "70%" },
        { name: "AI Basics", percent: "55%" },
        { name: "Problem Solving", percent: "65%" }
      ]
    }
  ];

  return (
    <section id="skills">
      <div className="container">
        <motion.div 
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUpVariant}
        >
          <span className="section-label">// Technical Skills</span>
          <h2>My Tech Arsenal</h2>
          <p>Technologies and tools I work with</p>
        </motion.div>

        <div className="skills-grid">
          {categories.map((category, idx) => (
            <motion.div 
              key={category.title}
              className="glass-card skill-category"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUpVariant}
              transition={{ delay: idx * 0.1 }}
            >
              <h3>
                <span className={`cat-icon ${category.iconClass}`}>{category.icon}</span>
                {category.title}
              </h3>
              <div className="skill-list">
                {category.skills.map(skill => (
                  <div className="skill-item" key={skill.name}>
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percent">{skill.percent}</span>
                    </div>
                    <div className="skill-bar">
                      <motion.div 
                        className={`skill-progress ${category.barClass}`}
                        custom={skill.percent}
                        variants={skillBarVariant}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
