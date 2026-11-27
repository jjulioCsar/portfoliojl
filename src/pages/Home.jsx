import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import { Numeros, TPSystem, Projetos, Stack, Processo } from '../components/dev/Secoes';
import Education from '../components/Education';
import Projects from '../components/Projects';
import Portfolio from '../components/Portfolio';
import CTA from '../components/CTA';
import Footer from '../components/Footer';
import Lightbox from '../components/common/Lightbox';
import useScrollReveal from '../hooks/useScrollReveal';

/**
 * Portfólio de DESENVOLVEDOR DE SISTEMAS (27/11/2026). Ordem: quem sou → resultados → o case principal → outros
 * projetos → tecnologias → como trabalho → formação → marketing e design (secundário) → contato.
 */
const Home = () => {
    const [lightbox, setLightbox] = useState({ isOpen: false, image: null });
    // Uma chamada só, para a página inteira (revisão de 27/11: chamado em 9 componentes, um desligava os outros).
    useScrollReveal();

    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <Numeros />
                <TPSystem />
                <Projetos />
                <Stack />
                <Processo />
                <Education openLightbox={(image) => setLightbox({ isOpen: true, image })} />
                <Projects />
                <Portfolio openLightbox={(image) => setLightbox({ isOpen: true, image })} />
                <CTA />
            </main>
            <Footer />

            <Lightbox isOpen={lightbox.isOpen} image={lightbox.image} onClose={() => setLightbox({ isOpen: false, image: null })} />
        </>
    );
};

export default Home;
