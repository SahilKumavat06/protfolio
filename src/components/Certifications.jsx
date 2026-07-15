import { motion } from 'framer-motion';
import { FiAward } from 'react-icons/fi';
import { CERTIFICATIONS } from '../constants/data.js';
import './Certifications.css';

function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Certifications</span>
          <h2 className="section-title">Licenses &amp; certificates</h2>
        </div>

        <div className="cert-grid">
          {CERTIFICATIONS.map((cert, index) => (
            <motion.div
              key={cert.id}
              className="card cert-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <div className="cert-icon">
                <FiAward size={22} />
              </div>
              <h3 className="cert-title">{cert.title}</h3>
              <p className="cert-issuer">{cert.issuer}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
