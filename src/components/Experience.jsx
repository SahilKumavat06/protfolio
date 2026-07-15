import { motion } from 'framer-motion';
import { FiBriefcase } from 'react-icons/fi';
import { EXPERIENCE } from '../constants/data.js';
import './Experience.css';

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Experience</span>
          <h2 className="section-title">Where I&apos;ve worked</h2>
        </div>

        <div className="timeline">
          {EXPERIENCE.map((item, index) => (
            <motion.div
              key={item.id}
              className="timeline-item"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <div className="timeline-marker">
                <FiBriefcase size={16} />
              </div>
              <div className="card timeline-card">
                <span className="timeline-duration">{item.duration}</span>
                <h3 className="timeline-role">{item.role}</h3>
                <p className="timeline-company">{item.company}</p>
                <ul className="timeline-points">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
