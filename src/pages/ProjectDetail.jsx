import React, { useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { projectsData } from '../data/projectsData';
import Footer from '../components/Footer';
import Lightbox from '../components/common/Lightbox';
import './ProjectDetail.css';

/**
 * Página de um case de marketing e design (redesenhada em 27/11/2026, no visual do portfólio de desenvolvedor).
 * Antes: um quadro gigante só com o logo, "métricas" que eram palavras ("Lead K", "Autoridade") e títulos encavalados.
 * Agora: quem é o cliente e o que foi feito no topo, a lista do trabalho, só os números de verdade e a galeria.
 */
const temNumero = (v) => /\d/.test(String(v ?? ''));

const ProjectDetail = () => {
    const { id } = useParams();
    const project = projectsData[id];
    const [ampliada, setAmpliada] = useState(null);

    useEffect(() => {
        window.scrollTo(0, 0);
        if (project) document.title = `${project.subtitle} | Júlio César`;
        return () => { document.title = 'Júlio César | Desenvolvedor de Sistemas'; };
    }, [id, project]);

    if (!project) return <Navigate to="/" replace />;

    const numeros = (project.metrics || []).filter((m) => temNumero(m.value));
    const outros = Object.values(projectsData).filter((p) => p.id !== project.id).slice(0, 3);

    return (
        <>
            <nav className="navbar scrolled project-navbar" aria-label="Voltar">
                <div className="container navbar-container">
                    <Link to="/#marketing" className="case-voltar">
                        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
                        Voltar ao portfólio
                    </Link>
                </div>
            </nav>

            <main className="case-pagina">
                <div className="container">
                    <header className="case-topo">
                        <div className="case-topo-texto">
                            <span className="case-rotulo">{project.sector} · marketing e design</span>
                            <h1>{project.subtitle}</h1>
                            <p className="case-titulo">{project.title}</p>
                            <p className="case-contexto">{project.context}</p>
                            {project.siteUrl && (
                                <a href={project.siteUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                                    Ver o site
                                </a>
                            )}
                        </div>
                        <div className="case-logo">
                            <img src={project.heroImage} alt={`Logo ${project.subtitle}`} />
                        </div>
                    </header>

                    <div className="case-corpo">
                        {project.strategy && (
                            <section className="case-bloco" aria-labelledby="case-feito">
                                <h2 id="case-feito">O que eu fiz</h2>
                                <ul className="case-lista">
                                    {project.strategy.map((item) => <li key={item}>{item}</li>)}
                                </ul>
                            </section>
                        )}

                        {(numeros.length > 0 || project.comparison) && (
                            <section className="case-bloco" aria-labelledby="case-numeros">
                                <h2 id="case-numeros">{project.resultsDescription || 'Resultados'}</h2>
                                {numeros.length > 0 && (
                                    <ul className="case-numeros">
                                        {numeros.map((m) => (
                                            <li key={m.label}>
                                                <strong>{m.value}</strong>
                                                <span>{m.label}</span>
                                                {m.highlight && <small>{m.highlight}</small>}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                                {project.comparison && (
                                    <div className="case-comparacao">
                                        {Object.entries(project.comparison).map(([chave, d]) => (
                                            <div key={chave} className="case-barras">
                                                <h3>{chave === 'reach' ? 'Contas alcançadas' : 'Ações no perfil'}</h3>
                                                <div className="case-barra"><span>Antes</span><div><i style={{ width: `${Math.max(4, (d.before / d.during) * 100)}%` }} /></div><b>{d.beforeString}</b></div>
                                                <div className="case-barra durante"><span>Durante</span><div><i style={{ width: '100%' }} /></div><b>{d.duringString}</b></div>
                                                <p className="case-ganho">{d.gainText} ({d.gainPercent})</p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </section>
                        )}

                        {project.highlight && (
                            <blockquote className="case-destaque">{project.highlight}</blockquote>
                        )}

                        {project.gallery && project.gallery.length > 0 && (
                            <section className="case-bloco" aria-labelledby="case-pecas">
                                <h2 id="case-pecas">Peças</h2>
                                <ul className={`case-galeria ${project.gallery.length === 1 ? 'uma' : ''}`}>
                                    {project.gallery.map((item) => (
                                        <li key={item.src}>
                                            <button type="button" onClick={() => setAmpliada(item)} aria-label={`Ampliar: ${item.title || item.alt}`}>
                                                <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
                                            </button>
                                            {item.title && <span>{item.title}</span>}
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        )}

                        <section className="case-bloco" aria-labelledby="case-outros">
                            <h2 id="case-outros">Outros cases</h2>
                            <ul className="case-outros">
                                {outros.map((p) => (
                                    <li key={p.id}>
                                        <Link to={`/project/${p.id}`}>
                                            <span className="case-rotulo">{p.sector}</span>
                                            <strong>{p.subtitle}</strong>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    </div>
                </div>
            </main>

            <Footer />
            <Lightbox isOpen={!!ampliada} image={ampliada?.src} titulo={ampliada?.title || ampliada?.alt} onClose={() => setAmpliada(null)} />
        </>
    );
};

export default ProjectDetail;
