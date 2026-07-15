import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import { PROJECTS } from '../constants/data.js';
import './Projects.css';

function getFilters() {
  const techs = new Set(['All']);
  PROJECTS.forEach((project) => project.tech.forEach((t) => techs.add(t)));
  return Array.from(techs);
}

function ProjectImagePlaceholder({ name }) {
  const initials = name
    .split(' ')
    .map((word) => word[0])
    .slice(0, 2)
    .join('');

  return (
    <div className="project-image-placeholder" aria-hidden="true">
      <span>{initials}</span>
    </div>
  );
}

function Projects() {
  const filters = useMemo(getFilters, []);
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects =
    activeFilter === 'All' ? PROJECTS : PROJECTS.filter((project) => project.tech.includes(activeFilter));

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Projects</span>
          <h2 className="section-title">Things I&apos;ve built</h2>
          <p className="section-subtitle">A selection of full stack and frontend projects.</p>
        </div>

        <div className="project-filters" role="tablist" aria-label="Filter projects by technology">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter}
              className={`project-filter ${activeFilter === filter ? 'project-filter-active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                className="card project-card"
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
              >
                <ProjectImagePlaceholder name={project.name} />

                <div className="project-card-body">
                  <span className="project-category">{project.category}</span>
                  <h3 className="project-name">{project.name}</h3>
                  <p className="project-description">{project.description}</p>

                  <div className="project-tech">
                    {project.tech.map((tech) => (
                      <span key={tech} className="project-tech-pill">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-links">
                    <a href={project.github} className="btn btn-secondary project-btn" target="_blank" rel="noreferrer">
                      <FiGithub size={16} /> Code
                    </a>
                    <a href={project.demo} className="btn btn-primary project-btn" target="_blank" rel="noreferrer">
                      <FiExternalLink size={16} /> Live Demo
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default Projects;
