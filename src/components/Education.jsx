import { motion } from 'framer-motion';
import { FiBookOpen } from 'react-icons/fi';
import { EDUCATION } from '../constants/data.js';
import './Education.css';

function Education() {
  return (
    <section id="education" className="section education-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Education</span>
          <h2 className="section-title">Academic background</h2>
        </div>

        <div className="education-list">
          {EDUCATION.map((item, index) => (
            <motion.div
              key={item.id}
              className="card education-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <div className="education-icon">
                <FiBookOpen size={20} />
              </div>
              <div>
                <h3 className="education-degree">{item.degree}</h3>
                <div className="education-meta">
                  <span>{item.meta}</span>
                  <span className="education-dot" aria-hidden="true">
                    •
                  </span>
                  <span>{item.duration}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
