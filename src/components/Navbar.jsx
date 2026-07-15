import { useState } from 'react';
import { FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi';
import { NAV_LINKS } from '../constants/data.js';
import { useActiveSection } from '../hooks/useActiveSection.js';
import { useScrollPosition } from '../hooks/useScrollPosition.js';
import { scrollToSection } from '../utils/helpers.js';
import './Navbar.css';

function Navbar({ isDark, onToggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const scrolled = useScrollPosition(40);
  const sectionIds = NAV_LINKS.map((link) => link.href.replace('#', ''));
  const activeId = useActiveSection(sectionIds);

  const handleNavClick = (href) => {
    setIsOpen(false);
    scrollToSection(href);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a
          href="#home"
          className="navbar-logo"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          aria-label="Sahil Kumavat home"
        >
          SK
        </a>

        <nav className={`navbar-links ${isOpen ? 'navbar-links-open' : ''}`} aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const id = link.href.replace('#', '');
            return (
              <a
                key={link.href}
                href={link.href}
                className={`navbar-link ${activeId === id ? 'navbar-link-active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>

          <button
            type="button"
            className="navbar-burger"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
