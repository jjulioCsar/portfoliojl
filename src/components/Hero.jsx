import React from 'react';
import fotoPerfilPNG from '../assets/personal/PERFIL_INSTA-removebg-preview.png';
import { CONTATO } from '../data/dev';
import './Hero.css';

const Hero = () => {

    return (
        <section id="hero" className="hero">
            <div className="bg-glow"></div>

            <div className="container hero-container">
                <div className="hero-content">
                    <span className="hero-eyebrow reveal">Desenvolvedor de sistemas</span>
                    <h1 className="hero-title reveal">
                        Eu construo os sistemas que fazem <span>a indústria funcionar.</span>
                    </h1>
                    <p className="hero-description reveal delay-100">
                        Criei do zero o TP System, que roda o dia a dia de duas indústrias com mais de 300 funcionários:
                        qualidade, produção, manutenção, RH, compras, logística e IA, num sistema só.
                    </p>
                    <div className="hero-cta reveal delay-200">
                        <a href="#tp-system" className="btn btn-primary btn-glow">Ver o TP System</a>
                        <a href={CONTATO.curriculo} target="_blank" rel="noopener noreferrer" className="btn btn-outline">Currículo (PDF)</a>
                        <a href={CONTATO.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline">GitHub</a>
                    </div>
                </div>

                <div className="hero-visual reveal delay-100">
                    <div className="hero-image-wrapper">
                        <img src={fotoPerfilPNG} alt="Júlio César" className="hero-main-photo" fetchPriority="high" />
                        <div className="hero-photo-fade"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
