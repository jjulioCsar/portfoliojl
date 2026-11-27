import React, { useState, useEffect } from 'react';
import logoSemCor from '../assets/personal/LOGO - SEM COR.webp';
import { CONTATO } from '../data/dev';
import './Navbar.css';

const LINKS = [
    { id: 'tp-system', rotulo: 'TP System' },
    { id: 'projetos', rotulo: 'Projetos' },
    { id: 'stack', rotulo: 'Tecnologias' },
    { id: 'processo', rotulo: 'Como trabalho' },
    { id: 'contact', rotulo: 'Contato' },
];

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll, { passive: true });

        const observer = new IntersectionObserver(
            (entries) => entries.forEach((entry) => { if (entry.isIntersecting) setActiveSection(entry.target.id); }),
            { rootMargin: '-30% 0px -70% 0px' }
        );
        const sections = document.querySelectorAll('section[id]');
        sections.forEach((section) => observer.observe(section));

        return () => {
            window.removeEventListener('scroll', handleScroll);
            observer.disconnect();
        };
    }, []);

    const closeMenu = () => setIsOpen(false);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} aria-label="Navegação principal">
            <div className="container navbar-container">
                <a href="#hero" className="logo" aria-label="Júlio César — início">
                    <img src={logoSemCor} alt="" className="logo-img" />
                </a>

                <ul id="menu-principal" className={`nav-links ${isOpen ? 'active' : ''}`}>
                    {LINKS.map((l) => (
                        <li key={l.id}>
                            <a href={`#${l.id}`} className={`nav-link ${activeSection === l.id ? 'active' : ''}`} onClick={closeMenu}>{l.rotulo}</a>
                        </li>
                    ))}
                    <li className="mobile-cta-link">
                        <a href={CONTATO.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-glow" onClick={closeMenu}>Falar comigo</a>
                    </li>
                </ul>

                <div className="nav-cta">
                    <a href={CONTATO.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-glow">Falar comigo</a>
                </div>

                <button
                    type="button"
                    className={`mobile-menu-btn ${isOpen ? 'open' : ''}`}
                    onClick={() => setIsOpen((v) => !v)}
                    aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
                    aria-expanded={isOpen}
                    aria-controls="menu-principal"
                >
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
