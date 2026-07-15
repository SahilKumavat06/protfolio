import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../constants/data.js';
import './Skills.css';

function SkillBar({ name, level }) {
  return (
    <div className="skill-bar">
      <div className="skill-bar-head">
        <span>{name}</span>
        <span className="skill-bar-level">{level}%</span>
      </div>
      <div className="skill-bar-track">
        <motion.div
          className="skill-bar-fill"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Skills</span>
          <h2 className="section-title">What I work with</h2>
          <p className="section-subtitle">Languages, frameworks and tools I use to build complete web applications.</p>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group, index) => (
            <motion.div
              key={group.category}
              className="card skill-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
            >
              <h3 className="skill-card-title">{group.category}</h3>
              <div className="skill-card-list">
                {group.skills.map((skill) => (
                  <SkillBar key={skill.name} name={skill.name} level={skill.level} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
