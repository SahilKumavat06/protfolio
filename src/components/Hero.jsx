import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowUpRight } from 'react-icons/fi';
import profileImage from '../assets/profile.jpg';
import { PERSONAL_INFO } from '../constants/data.js';
import { useTypingEffect } from '../hooks/useTypingEffect.js';
import { scrollToSection } from '../utils/helpers.js';
import './Hero.css';

const ROLES = ['Full Stack Developer', 'React.js Developer', 'Django Developer'];

function Hero() {
  const typedRole = useTypingEffect(ROLES);

  return (
    <section id="home" className="hero section">
      <div className="container hero-inner">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <span className="hero-eyebrow">Hello, I&apos;m</span>
          <h1 className="hero-name">{PERSONAL_INFO.name}</h1>
          <h2 className="hero-role">
            {typedRole}
            <span className="hero-cursor" aria-hidden="true" />
          </h2>
          <p className="hero-intro">{PERSONAL_INFO.intro}</p>

          <div className="hero-cta">
            <a href={PERSONAL_INFO.resumeUrl} className="btn btn-primary" download>
              <FiDownload size={17} /> Download Resume
            </a>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => scrollToSection('#contact')}
            >
              Contact Me <FiArrowUpRight size={17} />
            </button>
          </div>

          <div className="hero-social">
            <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
              <FiGithub size={19} />
            </a>
            <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
              <FiLinkedin size={19} />
            </a>
            <a href={`mailto:${PERSONAL_INFO.email}`} aria-label="Send an email">
              <FiMail size={19} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-image-wrap"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div className="hero-image-float">
            <img src={profileImage} alt={`Portrait of ${PERSONAL_INFO.name}`} className="hero-image" />
          </div>
          <div className="hero-ring" aria-hidden="true" />
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
