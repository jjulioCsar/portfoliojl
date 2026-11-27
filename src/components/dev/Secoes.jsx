import React from 'react';
import useScrollReveal from '../../hooks/useScrollReveal';
import { NUMEROS, TP_SYSTEM, PROJETOS, VIDEOS, SITES, STACK, PROCESSO, CONTATO } from '../../data/dev';
import './dev.css';

/** Cabeçalho de seção: rótulo em mono + título + texto opcional. */
const Cabecalho = ({ rotulo, titulo, texto }) => (
    <header className="dev-cabecalho reveal">
        <span className="dev-rotulo">{rotulo}</span>
        <h2>{titulo}</h2>
        {texto && <p>{texto}</p>}
    </header>
);

const Seta = () => (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" /></svg>
);

/* ═══ Resultados: a faixa logo abaixo do topo ═══ */
export const Numeros = () => {
    useScrollReveal();
    return (
        <section className="dev-numeros" aria-label="Resultados">
            <div className="container dev-numeros-grade">
                {NUMEROS.map((n) => (
                    <div key={n.rotulo} className="dev-numero reveal">
                        <strong>{n.valor}</strong>
                        <span>{n.rotulo}</span>
                        <small>{n.detalhe}</small>
                    </div>
                ))}
            </div>
        </section>
    );
};

/* ═══ O case principal ═══ */
export const TPSystem = () => {
    useScrollReveal();
    return (
        <section id="tp-system" className="dev-secao">
            <div className="container">
                <Cabecalho
                    rotulo="Case principal · em produção"
                    titulo="TP System: o sistema que roda duas indústrias"
                    texto={TP_SYSTEM.resumo}
                />

                <div className="dev-tp-topo reveal">
                    <p className="dev-papel">{TP_SYSTEM.papel}</p>
                    <ul className="dev-tamanho" aria-label="Tamanho do software">
                        {TP_SYSTEM.tamanho.map((t) => (
                            <li key={t.rotulo}><strong>{t.valor}</strong><span>{t.rotulo}</span></li>
                        ))}
                    </ul>
                </div>

                <h3 className="dev-subtitulo reveal">Doze setores, um sistema</h3>
                <ul className="dev-setores">
                    {TP_SYSTEM.setores.map((s) => (
                        <li key={s.nome} className="dev-setor reveal">
                            <h4>{s.nome}</h4>
                            <p>{s.faz}</p>
                        </li>
                    ))}
                </ul>

                <h3 className="dev-subtitulo reveal">Por dentro</h3>
                <div className="dev-arquitetura reveal" role="list" aria-label="Arquitetura em camadas">
                    {TP_SYSTEM.arquitetura.map((c) => (
                        <div key={c.camada} className="dev-camada" role="listitem">
                            <span className="dev-camada-nome">{c.camada}</span>
                            <div className="dev-camada-itens">{c.itens.map((i) => <span key={i}>{i}</span>)}</div>
                        </div>
                    ))}
                </div>

                <h3 className="dev-subtitulo reveal">Segurança e continuidade</h3>
                <ul className="dev-seguranca">
                    {TP_SYSTEM.seguranca.map((s) => (
                        <li key={s.titulo} className="reveal">
                            <h4>{s.titulo}</h4>
                            <p>{s.texto}</p>
                        </li>
                    ))}
                </ul>

                <div className="dev-ia-origem">
                    <div className="dev-ia reveal">
                        <h3 className="dev-subtitulo">IA trabalhando junto</h3>
                        <ul>{TP_SYSTEM.ia.map((t) => <li key={t}>{t}</li>)}</ul>
                    </div>
                    <div className="dev-origem reveal">
                        <h3 className="dev-subtitulo">Como começou</h3>
                        <p>{TP_SYSTEM.origem}</p>
                    </div>
                </div>
                <p className="dev-nota reveal">O sistema é interno das empresas: telas e números de produção não são públicos. Os vídeos abaixo mostram as ideias com dados fictícios.</p>
            </div>
        </section>
    );
};

/* ═══ Outros sistemas, a série de vídeos e os sites ═══ */
export const Projetos = () => {
    useScrollReveal();
    return (
        <section id="projetos" className="dev-secao dev-secao-alt">
            <div className="container">
                <Cabecalho rotulo="Outros projetos" titulo="Sistemas, apps e vídeos em código" />

                <div className="dev-projetos">
                    {PROJETOS.map((p) => (
                        <article key={p.nome} className="dev-projeto reveal">
                            <div className="dev-projeto-imagem"><img src={p.imagem} alt={`Tela do ${p.nome}`} loading="lazy" decoding="async" /></div>
                            <div className="dev-projeto-texto">
                                <span className="dev-rotulo">{p.tipo}</span>
                                <h3>{p.nome}</h3>
                                <p>{p.texto}</p>
                                <ul className="dev-chips">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                                <a href={p.url} target="_blank" rel="noopener noreferrer" className="dev-link">Ver no ar <Seta /></a>
                            </div>
                        </article>
                    ))}
                </div>

                <article className="dev-videos reveal">
                    <div className="dev-videos-texto">
                        <span className="dev-rotulo">Série de Reels</span>
                        <h3>Vídeos feitos em código</h3>
                        <p>{VIDEOS.texto}</p>
                        <ul className="dev-chips">{VIDEOS.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                        <a href={CONTATO.instagram} target="_blank" rel="noopener noreferrer" className="dev-link">Assistir no Instagram <Seta /></a>
                    </div>
                    <ul className="dev-videos-quadros">
                        {VIDEOS.quadros.map((q) => (
                            <li key={q.legenda}><img src={q.imagem} alt={q.legenda} loading="lazy" decoding="async" /><span>{q.legenda}</span></li>
                        ))}
                    </ul>
                </article>

                <h3 className="dev-subtitulo reveal">Sites no ar</h3>
                <ul className="dev-sites">
                    {SITES.map((s) => (
                        <li key={s.nome} className="reveal">
                            <a href={s.url} target="_blank" rel="noopener noreferrer" className="dev-site">
                                <img src={s.imagem} alt={`Página inicial do site ${s.nome}`} loading="lazy" decoding="async" />
                                <span className="dev-site-nome">{s.nome} <Seta /></span>
                                <span className="dev-site-texto">{s.texto}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

/* ═══ Tecnologias ═══ */
export const Stack = () => {
    useScrollReveal();
    return (
        <section id="stack" className="dev-secao">
            <div className="container">
                <Cabecalho rotulo="Tecnologias" titulo="O que eu uso no dia a dia" texto="As ferramentas dos sistemas que estão em produção — não uma lista de cursos." />
                <div className="dev-stack">
                    {STACK.map((g) => (
                        <div key={g.grupo} className="dev-stack-grupo reveal">
                            <h3>{g.grupo}</h3>
                            <ul className="dev-chips">{g.itens.map((i) => <li key={i}>{i}</li>)}</ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

/* ═══ Como eu trabalho ═══ */
export const Processo = () => {
    useScrollReveal();
    return (
        <section id="processo" className="dev-secao dev-secao-alt">
            <div className="container">
                <Cabecalho rotulo="Como eu trabalho" titulo="Do chão de fábrica ao sistema no ar" />
                <ol className="dev-processo">
                    {PROCESSO.map((p, i) => (
                        <li key={p.titulo} className="reveal">
                            <span className="dev-passo">{String(i + 1).padStart(2, '0')}</span>
                            <h3>{p.titulo}</h3>
                            <p>{p.texto}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
};
