/**
 * Conteúdo do portfólio de DESENVOLVEDOR DE SISTEMAS (reforma de 27/11/2026).
 * Os textos moram aqui; os componentes em src/components/dev só desenham.
 *
 * ⚠️ Números do TP System: tamanho do SOFTWARE medido no repositório em 27/11/2026 (telas, rotas, testes, linhas,
 * commits) e o porte real das fábricas que o Júlio informou (duas indústrias, mais de 300 funcionários). Nada de
 * produção, faturamento, RH ou nome de cliente das fábricas. Ao atualizar, meça de novo — não arredonde para cima.
 */
import siteTech from '../assets/sites/techplast.webp';
import siteTamp from '../assets/sites/tampplast.webp';
import siteInjetech from '../assets/sites/injetech.webp';
import siteTeo from '../assets/sites/teomotos.webp';
import siteRecanto from '../assets/sites/recanto.webp';
import siteMoon from '../assets/sites/moon.webp';
import siteLsr from '../assets/sites/lsr.webp';
import siteMyBoss from '../assets/sites/mybossclub.webp';
import appTaywan from '../assets/projects/taywan/app taywan.webp';
import reelErp from '../assets/tpsystem/erp.webp';
import reelFabrica from '../assets/tpsystem/fabrica.webp';
import reelCelular from '../assets/tpsystem/celular.webp';

export const CONTATO = {
    whatsapp: 'https://wa.me/5582991480837?text=Ol%C3%A1%20J%C3%BAlio%2C%20vi%20seu%20portf%C3%B3lio%20de%20desenvolvimento%20e%20gostaria%20de%20conversar.',
    linkedin: 'https://www.linkedin.com/in/juliodevmkt/',
    instagram: 'https://www.instagram.com/juliodev.mkt/',
    github: 'https://github.com/jjulioCsar',
    email: 'jc.csar7@gmail.com',
    curriculo: '/curriculo-julio-cesar.pdf',
};

/** A faixa de resultados logo abaixo do topo. */
export const NUMEROS = [
    { valor: '2', rotulo: 'indústrias rodando no sistema que eu criei', detalhe: 'que somam mais de 300 funcionários' },
    { valor: '12', rotulo: 'setores num sistema só', detalhe: 'da qualidade à diretoria' },
    { valor: '15 mil+', rotulo: 'testes automatizados', detalhe: 'rodam antes de cada publicação' },
    { valor: '450 mil+', rotulo: 'linhas de TypeScript', detalhe: 'em produção desde junho de 2026' },
];

export const TP_SYSTEM = {
    resumo:
        'Duas indústrias de embalagens plásticas controlavam qualidade, produção, manutenção, RH e compras em planilhas, papel e grupos de WhatsApp. Eu criei, do zero, o sistema que juntou tudo isso num lugar só. Hoje ele roda o dia a dia de fábricas que trabalham em três turnos.',
    papel: 'Criei a arquitetura e conduzo o desenvolvimento (cerca de 95% dos commits), com fluxo assistido por IA, revisão de código automatizada e uma suíte de testes que barra regressões. Desde o meio do projeto, divido o trabalho com mais um programador.',
    tamanho: [
        { valor: '185', rotulo: 'telas' },
        { valor: '296', rotulo: 'rotas de API' },
        { valor: '1.100+', rotulo: 'arquivos de teste' },
        { valor: '1.400+', rotulo: 'migrações de banco versionadas' },
        { valor: '4.600+', rotulo: 'commits' },
        { valor: '4', rotulo: 'empresas do grupo' },
    ],
    setores: [
        { nome: 'Qualidade', faz: 'Inspeções com ficha digital, não conformidades, planos de ação, calibração, auditorias e documentos.' },
        { nome: 'Produção', faz: 'Lançamento de produção, apontamento do turno ao vivo, OEE, carga máquina e composição de insumos.' },
        { nome: 'Manutenção', faz: 'Ordens de serviço, preventivas geradas por plano mestre, peças e estoque, disponibilidade das máquinas.' },
        { nome: 'Segurança do Trabalho', faz: 'Fichas de EPI com assinatura, acidentes, extintores e treinamentos.' },
        { nome: 'Recursos Humanos', faz: 'Colaboradores, documentos, ponto, ASO, transferências entre empresas, com dado pessoal cifrado.' },
        { nome: 'Compras', faz: 'Solicitações com aprovação por alçada, cotações, fornecedores e pedidos ligados ao ERP.' },
        { nome: 'Logística', faz: 'Frota, fretes, rastreamento dos caminhões e vistoria de retorno.' },
        { nome: 'Comercial', faz: 'Pedidos, faixa de preço por tipo de carga e carteira dos vendedores.' },
        { nome: 'Gerência', faz: 'Painel gerencial com produção, carga, manutenção e qualidade lado a lado.' },
        { nome: 'Diretoria', faz: 'Indicadores do grupo mês a mês, com a mesma conta de cada setor.' },
        { nome: 'Financeiro', faz: 'Visões que nascem da integração com o ERP, sem redigitar nada.' },
        { nome: 'Marketing', faz: 'Fluxo de aniversariantes e posts, com aprovação do RH.' },
    ],
    arquitetura: [
        { camada: 'Interface', itens: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'PWA com modo offline (IndexedDB)'] },
        { camada: 'Servidor', itens: ['Rotas de API no Next.js', 'Vercel', 'Tarefas agendadas', 'Notificações push'] },
        { camada: 'Dados', itens: ['PostgreSQL (Supabase)', 'Row Level Security por empresa e por alçada', 'Realtime', '1.400+ migrações versionadas'] },
        { camada: 'Integrações', itens: ['ERP da fábrica por conectores que empurram os dados (sem porta aberta)', 'WhatsApp', 'Rastreamento de frota', 'Leitura de PDF e planilhas'] },
        { camada: 'IA', itens: ['Assistente com ferramentas fechadas (Gemini)', 'Leitura automática de documentos', 'Custo de cada chamada medido'] },
    ],
    seguranca: [
        { titulo: 'Acesso no banco, não só na tela', texto: 'Cada tabela tem Row Level Security: a pessoa só lê e grava o que a empresa e a alçada dela permitem, mesmo que alguém chame a API direto.' },
        { titulo: 'Dado pessoal cifrado', texto: 'CPF e PIS ficam cifrados com AES-256-GCM e são buscados por índice cego. Arquivos do RH só abrem por link assinado.' },
        { titulo: 'Nada apagado some', texto: 'Uma lixeira auditada guarda a linha inteira antes de qualquer exclusão, com quem apagou, quando e por quê.' },
        { titulo: 'A fábrica não para', texto: 'Cópia diária num banco reserva separado, aviso se a cópia falhar e modo de emergência para continuar trabalhando nele.' },
        { titulo: 'Integração sem porta aberta', texto: 'O ERP da fábrica empurra os dados para a nuvem com chave; a nuvem nunca entra na rede da empresa.' },
        { titulo: '15 mil testes antes de subir', texto: 'Cada publicação passa por checagem de tipos, regras de hooks e mais de 15 mil testes. Vários foram feitos para quebrar quando alguém muda uma regra sem declarar.' },
    ],
    ia: [
        'Assistente que responde a cada setor com os dados do próprio sistema, usando só consultas fechadas e respeitando a permissão de quem pergunta.',
        'Robô que lê o erro registrado, corrige em uma branch e roda os testes. Conserto pequeno e só de código ele publica sozinho; o que mexe em banco, permissão ou segurança espera a minha aprovação.',
        'Toda entrega passa por revisão de código de duas IAs diferentes antes de ir para produção.',
    ],
    origem:
        'Começou com dois protótipos meus para o setor de compras: uma automação que todo dia cruzava duas fontes de dados e entregava a planilha do mês pronta (antes eram horas de trabalho manual e itens esquecidos), e um sistema de solicitações com aprovação. Os dois mostraram o caminho e foram absorvidos pelo TP System.',
};

export const PROJETOS = [
    {
        nome: 'MOON ERP',
        tipo: 'ERP SaaS',
        texto: 'Modernização de um ERP SaaS legado em camadas, sem reescrever o que já funcionava: PDV, estoque, contas a pagar e a receber, clientes e emissão fiscal. Ambiente em Docker e plano de migração do banco.',
        stack: ['PHP', 'CodeIgniter 4', 'Docker', 'JavaScript'],
        imagem: siteMoon,
        url: 'https://mooonerp.vercel.app/',
        rotuloLink: 'Ver a apresentação',
    },
    {
        nome: 'Team Taywan',
        tipo: 'Plataforma + app Android',
        texto: 'Plataforma de assessoria fitness: o personal monta treinos, dietas e avaliações físicas; o aluno acompanha progresso e hidratação pelo app. Web e Android com a mesma base de código.',
        stack: ['React', 'Supabase', 'PostgreSQL', 'Capacitor', 'Android'],
        imagem: appTaywan,
        url: 'https://www.teamtaywannascimento.com.br',
    },
];

/** A série de Reels feita em código — quadros com dados fictícios. */
export const VIDEOS = {
    texto: 'Uma série de vídeos curtos sobre o que eu construo, feitos inteiramente em código: cada cena é um componente React renderizado quadro a quadro, com a legenda sincronizada palavra por palavra a partir da minha voz, transcrita no próprio computador.',
    stack: ['Remotion', 'React', 'TypeScript', 'Whisper (local)', 'FFmpeg'],
    quadros: [
        { imagem: reelErp, legenda: 'O ERP conversa com a nuvem sem abrir porta' },
        { imagem: reelFabrica, legenda: 'Se o sistema cair, a fábrica não para' },
        { imagem: reelCelular, legenda: 'Os dados da fábrica no celular' },
    ],
};

export const SITES = [
    { nome: 'Techplast', texto: 'Site institucional de indústria de embalagens.', imagem: siteTech, url: 'https://www.techplastembalagens.com.br' },
    { nome: 'TampPlast', texto: 'Site e catálogo de fechamentos plásticos.', imagem: siteTamp, url: 'https://www.tampplast.com.br' },
    { nome: 'Injetech', texto: 'Site da divisão de injeção plástica do grupo.', imagem: siteInjetech, url: 'https://www.injetechbrasil.com.br' },
    { nome: 'Teo Motos', texto: 'Vitrine de estoque de motos com busca.', imagem: siteTeo, url: 'https://www.teomotos.com.br' },
    { nome: 'Recanto Feijoeiro', texto: 'Cardápio digital interativo.', imagem: siteRecanto, url: 'https://recantofeijoeiro.com.br' },
    { nome: 'LSR Contabilidade', texto: 'Site de escritório de contabilidade, com captação de clientes.', imagem: siteLsr, url: 'https://lsrcontabilidade.com.br/' },
    { nome: 'My Boss Club', texto: 'Página de links de barbearia com plano de assinatura e unidades.', imagem: siteMyBoss, url: 'https://mybossclub-linktree.vercel.app/' },
];

export const STACK = [
    { grupo: 'Front-end', itens: ['TypeScript', 'React', 'Next.js', 'Tailwind', 'PWA / offline'] },
    { grupo: 'Back-end e dados', itens: ['PostgreSQL', 'Supabase', 'Row Level Security', 'APIs REST', 'PHP / CodeIgniter', 'Python'] },
    { grupo: 'IA', itens: ['Gemini', 'Assistentes com ferramentas', 'Leitura de documentos', 'Whisper'] },
    { grupo: 'Qualidade', itens: ['Jest', 'Testes de regressão', 'Revisão de código por IA', 'Git'] },
    { grupo: 'Infra', itens: ['Vercel', 'Docker', 'Push notifications', 'Tarefas agendadas', 'Backup e contingência'] },
    { grupo: 'Mobile e vídeo', itens: ['Capacitor (Android)', 'Remotion', 'FFmpeg'] },
];

/** Como eu trabalho — é uma sequência de verdade, por isso numerada. */
export const PROCESSO = [
    { titulo: 'Vou até onde o trabalho acontece', texto: 'Antes de desenhar tela, entendo o processo com quem faz: o chão de fábrica, o comprador, o RH.' },
    { titulo: 'Modelo os dados e as permissões', texto: 'Quem vê o quê, quem aprova o quê. A regra mora no banco e em funções testadas, não espalhada nas telas.' },
    { titulo: 'Testo antes de publicar', texto: 'Tipos, testes automatizados e revisão de código antes de cada publicação, que sai em horários combinados para não atrapalhar quem está trabalhando.' },
    { titulo: 'Mantenho no ar', texto: 'Erros de produção viram alerta, as sugestões de quem usa chegam pelo próprio sistema e o que se usa de verdade é medido tela a tela.' },
];
