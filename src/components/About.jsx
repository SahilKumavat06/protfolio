import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../constants/data.js';
import { useCounter } from '../hooks/useCounter.js';
import './About.css';

const STATS = [
  { id: 'stat-1', label: 'Internships Completed', value: 2, suffix: '' },
  { id: 'stat-2', label: 'Projects Built', value: 5, suffix: '+' },
  { id: 'stat-3', label: 'Technologies Used', value: 12, suffix: '+' },
  { id: 'stat-4', label: 'CGPA', value: 7.16, suffix: '', decimal: true },
];

function StatCounter({ stat }) {
  const [count, ref] = useCounter(stat.decimal ? stat.value * 100 : stat.value);
  const displayValue = stat.decimal ? (count / 100).toFixed(2) : count;

  return (
    <div className="about-stat" ref={ref}>
      <span className="about-stat-value">
        {displayValue}
        {stat.suffix}
      </span>
      <span className="about-stat-label">{stat.label}</span>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">About Me</span>
          <h2 className="section-title">Get to know me</h2>
        </div>

        <div className="about-grid">
          <motion.p
            className="about-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
          >
            {PERSONAL_INFO.about}
          </motion.p>

          <motion.div
            className="about-stats"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {STATS.map((stat) => (
              <StatCounter key={stat.id} stat={stat} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
