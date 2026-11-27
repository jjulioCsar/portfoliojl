import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import './Education.css';

import cert1 from '../assets/certificates/CERTIFICADO CURSO SENAI I.A.webp';
import cert2 from '../assets/certificates/Implementação_de_Negócios_Inovadores-Certificado_4060.webp';
import cert3 from '../assets/certificates/Modelagem_de_Projetos_de_Inovação-Certificado_4061.webp';
import cert4 from '../assets/certificates/Criatividade_e_Ideação_em_Projetos_de_Inovação-Certificado_4058.webp';
import cert5 from '../assets/certificates/Desvendando_a_Indústria_4.0___Visão_Geral-Certificado_4059_page-0001.webp';
import cert6 from '../assets/certificates/novo-mercado.jpeg';

// Técnicos primeiro (portfólio de desenvolvedor, 27/11/2026)
const certs = [
    { title: "Inteligência Artificial na Prática", org: "IEL/AL", img: cert1 },
    { title: "Desvendando a Indústria 4.0", org: "SENAI Alagoas", img: cert5 },
    { title: "Implementação de Negócios Inovadores", org: "SENAI Alagoas", img: cert2 },
    { title: "Modelagem de Projetos de Inovação", org: "SENAI Alagoas", img: cert3 },
    { title: "Criatividade e Ideação em Projetos", org: "SENAI Alagoas", img: cert4 },
    { title: "Certificação Social Media", org: "O Novo Mercado", img: cert6 }
];

const educationData = [
    {
        degree: "Técnico em Desenvolvimento Web",
        school: "SENAI Alagoas",
        period: "2023 - 2024",
        highlights: ["Front-end e UI/UX", "Projetos reais"]
    },
    {
        degree: "Marketing",
        school: "Estácio",
        period: "2026 - em andamento",
        highlights: ["Estratégia digital", "Comportamento do consumidor"]
    },
    {
        degree: "Certificação Social Media",
        school: "O Novo Mercado",
        period: "Concluído em 06/2026",
        highlights: ["Estratégia de conteúdo"]
    }
];

const Education = ({ openLightbox }) => {
    useScrollReveal();

    return (
        <section id="education" className="education">
            <div className="container">
                <div className="education-header reveal">
                    <span className="section-subtitle">Qualificação</span>
                    <h2>Formação e certificações</h2>
                </div>

                <div className="bento-education-grid">
                    {/* Bento Item: Formação Acadêmica */}
                    <div className="bento-item formation-card reveal">
                        <div className="bento-inner">
                            <div className="bento-header">
                                <span className="bento-label">Trajetória</span>
                                <h3>Formação Acadêmica</h3>
                            </div>
                            <div className="bento-timeline">
                                {educationData.map((item, index) => (
                                    <div key={index} className="bento-timeline-item">
                                        <div className="timeline-info">
                                            <span className="timeline-date-v2">{item.period}</span>
                                            <h4>{item.degree}</h4>
                                            <span className="timeline-school">{item.school}</span>
                                        </div>
                                        <div className="timeline-highlights">
                                            {item.highlights.map((h, i) => (
                                                <span key={i} className="h-tag">{h}</span>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                </div>

                {/* Certificações */}
                <div className="certifications-section reveal delay-300">
                    <h3>Certificações & Especializações</h3>
                    <div className="certs-grid">
                        {certs.map((cert, index) => (
                            <button
                                type="button"
                                key={index}
                                className="cert-card"
                                onClick={() => openLightbox(cert.img)}
                                aria-label={`Ver o certificado ${cert.title}`}
                            >
                                <div className="cert-badge">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                                </div>
                                <div className="cert-info">
                                    <h4>{cert.title}</h4>
                                    <span>{cert.org}</span>
                                </div>
                                <span className="cert-view-label">Ver certificado</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Education;
