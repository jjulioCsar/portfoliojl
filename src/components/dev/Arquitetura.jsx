import React from 'react';

/**
 * Desenho da arquitetura do TP System (27/11/2026). Só ideia: nenhum endereço, provedor de servidor da fábrica, tabela
 * ou segredo. No computador aparece o desenho; no celular, a lista em camadas que já existia (o SVG ficaria ilegível).
 */
const Caixa = ({ x, y, w, h, titulo, linhas, destaque }) => (
    <g>
        <rect x={x} y={y} width={w} height={h} rx="16" className={destaque ? 'arq-caixa arq-destaque' : 'arq-caixa'} />
        <text x={x + 20} y={y + 34} className="arq-titulo">{titulo}</text>
        {linhas.map((l, i) => <text key={l} x={x + 20} y={y + 62 + i * 22} className="arq-linha">{l}</text>)}
    </g>
);

const Seta = ({ d, tracejada, rotulo, rx, ry, dupla }) => (
    <g>
        <path d={d} className={tracejada ? 'arq-seta arq-tracejada' : 'arq-seta'} markerEnd="url(#arq-ponta)" markerStart={dupla ? 'url(#arq-ponta)' : undefined} />
        {rotulo && <text x={rx} y={ry} className="arq-rotulo" textAnchor="middle">{rotulo}</text>}
    </g>
);

const Arquitetura = () => (
    <figure className="arq">
        <svg viewBox="0 0 1100 600" role="img" aria-labelledby="arq-titulo arq-desc">
            <title id="arq-titulo">Arquitetura do TP System</title>
            <desc id="arq-desc">
                Quem usa entra pelo navegador ou celular e fala com o Next.js na Vercel, que lê e grava no PostgreSQL com
                controle de acesso por empresa e alçada. O conector do ERP envia os dados da fábrica com chave, sem porta
                aberta. A IA responde usando consultas fechadas. Notificações saem por push e WhatsApp. Uma cópia diária vai
                para um banco reserva separado. Só o conector do ERP é de mão única: os dados saem da fábrica, a nuvem não entra.
            </desc>
            <defs>
                <marker id="arq-ponta" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                    <path d="M0 0 L10 5 L0 10 z" className="arq-ponta" />
                </marker>
            </defs>

            <Caixa x={20} y={220} w={230} h={150} titulo="Quem usa" linhas={['Navegador e celular', 'PWA com modo offline', '12 setores']} />
            <Caixa x={350} y={200} w={300} h={190} titulo="Next.js na Vercel" linhas={['185 telas · 296 rotas de API', 'Regras de negócio testadas', 'Tarefas agendadas', '15 mil+ testes antes de subir']} destaque />
            <Caixa x={760} y={200} w={320} h={190} titulo="PostgreSQL (Supabase)" linhas={['Row Level Security por', 'empresa e por alçada', 'Dado pessoal cifrado', '1.400+ migrações versionadas']} destaque />
            <Caixa x={350} y={20} w={300} h={115} titulo="IA (Gemini)" linhas={['Consultas fechadas', 'Leitura de documentos']} />
            <Caixa x={760} y={20} w={320} h={115} titulo="Avisos" linhas={['Notificações push', 'WhatsApp']} />
            <Caixa x={350} y={460} w={300} h={115} titulo="Conector do ERP" linhas={['Roda na fábrica', 'Envia com chave, sem porta aberta']} />
            <Caixa x={760} y={460} w={320} h={115} titulo="Banco reserva" linhas={['Cópia diária separada', 'Modo de emergência']} />

            <Seta d="M260 295 L340 295" rotulo="HTTPS" rx={300} ry={283} dupla />
            <Seta d="M660 295 L750 295" rotulo="RLS" rx={705} ry={283} dupla />
            <Seta d="M500 190 L500 145" dupla />
            <Seta d="M640 215 Q700 200 755 120" />
            <Seta d="M500 460 L500 400" rotulo="só sai da fábrica" rx={560} ry={437} />
            <Seta d="M920 390 L920 450" tracejada rotulo="cópia diária" rx={975} ry={425} />
        </svg>
    </figure>
);

export default Arquitetura;
