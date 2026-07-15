import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { PERSONAL_INFO } from '../constants/data.js';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <span className="footer-logo">{PERSONAL_INFO.name}</span>
          <p className="footer-role">{PERSONAL_INFO.role}</p>
        </div>

        <div className="footer-social">
          <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
            <FiGithub size={18} />
          </a>
          <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
            <FiLinkedin size={18} />
          </a>
          <a href={`mailto:${PERSONAL_INFO.email}`} aria-label="Send an email">
            <FiMail size={18} />
          </a>
        </div>
      </div>
      <p className="footer-copyright">© 2026 {PERSONAL_INFO.name}. All Rights Reserved.</p>
    </footer>
  );
}

export default Footer;
