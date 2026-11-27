import React from 'react';
import logoSemCor from '../assets/personal/LOGO - SEM COR.webp';
import { CONTATO } from '../data/dev';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer section-alt">
            <div className="container footer-container">
                <div className="footer-top">
                    <div className="footer-brand">
                        <a href="/" className="logo" aria-label="Júlio César, página inicial">
                            <img src={logoSemCor} alt="" className="footer-logo-img" />
                        </a>
                        <p className="footer-bio">
                            Desenvolvedor de sistemas. Criador do TP System, o sistema de gestão de duas indústrias.
                        </p>
                    </div>

                    <div className="footer-links">
                        <h4>Navegação</h4>
                        <ul>
                            <li><a href="/#tp-system">TP System</a></li>
                            <li><a href="/#projetos">Projetos</a></li>
                            <li><a href="/#stack">Tecnologias</a></li>
                            <li><a href="/#marketing">Marketing & design</a></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h4>Contato</h4>
                        <ul>
                            <li><a href={`mailto:${CONTATO.email}`}>{CONTATO.email}</a></li>
                            <li><a href={CONTATO.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
                            <li><a href={CONTATO.curriculo} target="_blank" rel="noopener noreferrer">Currículo (PDF)</a></li>
                            <li><a href={CONTATO.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                            <li><a href={CONTATO.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
                            <li><a href={CONTATO.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Júlio César. Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
