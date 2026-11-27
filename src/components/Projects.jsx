import React from 'react';
import { Link } from 'react-router-dom';
import useScrollReveal from '../hooks/useScrollReveal';
import { projectsData } from '../data/projectsData';
import './Projects.css';

/**
 * Marketing e design — área SECUNDÁRIA do portfólio (27/11/2026). Cartões compactos em grade: antes cada case era um
 * bloco do tamanho da tela e esta parte ocupava mais espaço do que os sistemas.
 */
const Projects = () => {
  useScrollReveal();
  const projectsList = Object.values(projectsData);

  return (
    <section id="marketing" className="projects">
      <div className="container">
        <div className="projects-header reveal" style={{ marginBottom: '2rem' }}>
          <span className="section-subtitle">Também faço</span>
          <h2>Marketing e design</h2>
          <p>
            Antes do código, trabalhei com marca, conteúdo e tráfego pago para indústrias e negócios locais. É por isso que os sistemas que eu faço pensam em quem vai usar.
          </p>
        </div>

        <ul className="mkt-grade">
          {projectsList.map((project) => (
            <li key={project.id} className="reveal">
              <Link to={`/project/${project.id}`} className="mkt-card">
                <div className="mkt-logo"><img src={project.heroImage} alt={`Logo ${project.subtitle}`} loading="lazy" decoding="async" /></div>
                <span className="mkt-setor">{project.sector}</span>
                <h3>{project.subtitle}</h3>
                <p>{project.listDesc}</p>
                <span className="mkt-link">Ver case</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Projects;
