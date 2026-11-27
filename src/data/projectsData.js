import phLogo from '../assets/logos/LOGO PHJOIAS.jpg';
import techLogo from '../assets/logos/TECHPLAST LOGO BRANCA.png';
import tampLogo from '../assets/logos/1.png';
import injetechLogo from '../assets/logos/LOGO INJETECH.png';
import taywanLogo from '../assets/logos/logo_taywan.webp';
import truckTampImage from '../assets/cases/truck-tamp.webp';
import truckTechImage from '../assets/cases/truck-tech.webp';

// Taywan
import tw1 from '../assets/projects/taywan/TW 1 (1).webp';
import tw2 from '../assets/projects/taywan/TW 2 (1).webp';
import tw3 from '../assets/projects/taywan/TW 3 (1).webp';
import tw4 from '../assets/projects/taywan/TW 4 (1).webp';
import twBeforeAfter from '../assets/projects/taywan/Group 505.webp';
import twApp from '../assets/projects/taywan/app taywan.webp';

// Recanto
import recantoLogo from '../assets/projects/recanto/logo-high.webp';
import recanto1 from '../assets/projects/recanto/Frame.webp';
import recanto2 from '../assets/projects/recanto/Frame-1.webp';
import recanto3 from '../assets/projects/recanto/Frame-2.webp';

// Teo Motos
import teoLogo from '../assets/projects/teomotos/LOGO.jpg';
import teo1 from '../assets/projects/teomotos/perfil.jpeg';
import teo2 from '../assets/projects/teomotos/capa-reels.webp';
import teo3 from '../assets/projects/teomotos/site-mockup.webp';

export const projectsData = {
    'tech-plast': {
        id: 'tech-plast',
        title: 'Soluções em Moldes de Precisão',
        subtitle: 'Tech Plast',
        sector: 'Setor Industrial',
        listDesc: 'Atuação estratégica no desenvolvimento de autoridade digital e captação B2B para indústria de moldes técnicos.',
        siteUrl: 'https://www.techplastembalagens.com.br',
        heroImage: techLogo,
        context: "Indústria especializada no desenvolvimento de moldes de alta complexidade. O desafio era transparecer a precisão técnica e a robustez da engenharia através de um posicionamento digital que atraísse grandes indústrias e acelerasse o ciclo de vendas B2B.",
        resultsDescription: "Performance Industrial em 6 meses",
        strategy: [
            "Arquitetura de Branding para Engenharia Pesada",
            "Desenvolvimento de Ecossistema Digital de Alta Performance",
            "Estratégia de Captação de Leads B2B (MQL)",
            "Produção de Conteúdo Técnico Especializado",
            "SEO Tático para Termos de Fabricação de Moldes"
        ],
        metrics: [
            {
                value: 'Lead K',
                label: 'Captação Qualificada',
                highlight: 'Foco em grandes indústrias',
                sub: 'Conversão B2B ativa'
            },
            {
                value: 'Autoridade',
                label: 'Reconhecimento',
                highlight: 'Branding Industrial',
                featured: true
            }
        ],
        highlight: 'A Tech Plast consolidou-se como referência em moldaria técnica, utilizando o marketing para encurtar a distância entre a engenharia da fábrica e o departamento de compras de grandes players.',
        gallery: [
            {
                src: truckTechImage,
                title: 'Design de Plotagem de Caminhão',
                alt: 'Caminhão plotado com a identidade visual da Tech Plast'
            }
        ]
    },
    'tamp-plast': {
        id: 'tamp-plast',
        title: 'Inovação em Fechamentos Plásticos',
        subtitle: 'Tamp Plast',
        sector: 'Setor Industrial',
        listDesc: 'Digitalização de catálogo e expansão de mercado para fabricante de fechamentos plásticos.',
        siteUrl: 'https://www.tampplast.com.br',
        heroImage: tampLogo,
        context: "Líder no setor de fechamentos plásticos, a Tamp Plast precisava expandir sua presença geográfica. A estratégia focou em transformar a marca em uma vitrine digital de seus produtos, facilitando o acesso ao catálogo para distribuidores em todo o país.",
        resultsDescription: "Resultados de Expansão Nacional",
        strategy: [
            "Modernização de Identidade e Digital Assets",
            "Lançamento de Catálogo Digital Interativo",
            "Expansão Geográfica via Tráfego Segmentado",
            "Posicionamento de Liderança em Fechamentos Plásticos",
            "Automação de Atendimento de Primeiro Nível"
        ],
        metrics: [
            {
                value: 'Escala',
                label: 'Visibilidade de Produto',
                highlight: 'Catálogo digital ativo',
                sub: 'Alcance setorial ampliado'
            },
            {
                value: '100%',
                label: 'Digitally Native',
                highlight: 'Marca modernizada',
                featured: true
            }
        ],
        highlight: 'Com a Tamp Plast, o marketing serviu como motor de expansão, levando o catálogo de tampas a novas regiões e garantindo que a marca fosse a primeira opção em fechamentos plásticos no digital.',
        gallery: [
            {
                src: truckTampImage,
                title: 'Design de Plotagem de Caminhão',
                alt: 'Caminhão plotado com a identidade visual da Tamp Plast'
            }
        ]
    },
    'ph-joias': {
        id: 'ph-joias',
        title: 'Case de Crescimento Digital',
        subtitle: 'PH Joias',
        sector: 'Setor de Varejo',
        listDesc: 'Supervisão de marketing e performance focada em conversão, branding premium e escala no varejo online.',
        heroImage: phLogo,
        context: 'A marca buscava fortalecer presença digital, aumentar alcance e interações através de um posicionamento premium e estratégias agressivas de crescimento e vendas online.',
        resultsDescription: 'Resultados em ~90 dias',
        strategy: [
            'Posicionamento de marca e tom de voz exclusivo',
            'Planejamento de conteúdo voltado ao desejo e luxo',
            'Identidade visual estratégica para redes sociais',
            'Gestão de tráfego pago (Meta Ads)',
            'Análise de métricas em tempo real para tomada de decisão',
            'Promoções e eventos digitais sazonais sincronizados'
        ],
        metrics: [
            {
                value: '661k',
                label: 'Visualizações Totais',
                highlight: 'Alcance massivo de público',
                sub: '75,6% Orgânico / 24,4% Anúncios'
            },
            {
                value: '116k',
                label: 'Contas Alcançadas',
                highlight: '+414,9% de variação positiva',
                sub: 'Crescimento exponencial de base'
            },
            {
                value: '+11,2%',
                label: 'Crescimento de Seguidores',
                highlight: '+1.123 seguidores',
                sub: 'Variação total positiva no perfil'
            },
            {
                value: '135k',
                label: 'Visualizações',
                highlight: 'Melhor post – Tráfego Pago',
                featured: true
            },
            {
                value: '18,6k',
                label: 'Ações no Perfil',
                highlight: 'Interação e Visibilidade',
                sub: '13k Visitas / 5,5k Cliques'
            },
            {
                value: '3,7k',
                label: 'Interações Totais',
                highlight: 'Engajamento da Comunidade',
                sub: 'Curtidas, Comentários e Compartilhamentos'
            }
        ],
        comparison: {
            reach: {
                before: 22600,
                during: 116469,
                beforeString: '22,6k',
                duringString: '116,4k',
                gainText: '+93,8k Alcance',
                gainPercent: '+414,9%'
            },
            actions: {
                before: 3100,
                during: 18672,
                beforeString: '3,1k',
                duringString: '18,6k',
                gainText: '+15,5k Ações',
                gainPercent: '+502,3%'
            }
        },
        highlight: 'A força criativa do design e copywriting somada a constância fez com que publicações impulsionadas atingissem até 135.000 visualizações, demonstrando a relevância real da estratégia aplicada nas redes sociais com o tráfego pago.'
    },
    'injetech': {
        id: 'injetech',
        title: 'Lançamento de Marca Industrial',
        subtitle: 'Injetech',
        sector: 'Setor Industrial',
        listDesc: 'Criação de marca e posicionamento de mercado para nova divisão de injeção plástica.',
        siteUrl: 'https://www.injetechbrasil.com.br',
        heroImage: injetechLogo,
        context: "Injetech foi um projeto criado dentro da empresa Tampplast como uma nova ramificação voltada para a injeção plástica. Toda a criação da marca (design, logotipo e definição de cores) foi desenvolvida pela equipe de marketing, da qual participei diretamente, auxiliando o lançamento da marca de forma profissional no mercado.",
        resultsDescription: "Impacto no Lançamento",
        strategy: [
            "Criação de Identidade Visual Completa",
            "Definição de Posicionamento de Mercado",
            "Desenvolvimento de Website Institucional",
            "Estratégia de Lançamento Digital"
        ],
        metrics: [
            {
                value: '100%',
                label: 'Marca Autoral',
                highlight: 'Desenvolvido internamente',
                featured: true
            },
            {
                value: 'Lançamento',
                label: 'Presença Digital',
                highlight: 'Website e Redes Sociais'
            }
        ],
        highlight: 'O nascimento da Injetech representa a união entre design estratégico e visão de mercado, estabelecendo uma nova unidade de negócio com autoridade desde o primeiro dia.'
    },
    'taywan-nascimento': {
        id: 'taywan-nascimento',
        title: 'Autoridade e Credibilidade Online',
        subtitle: 'Taywan Nascimento',
        sector: 'Serviços Profissionais',
        listDesc: 'Gestão de Redes Sociais, Edição de Vídeos, Criação de Conteúdo e Desenvolvimento de Aplicativo Exclusivo.',
        siteUrl: 'https://www.teamtaywannascimento.com.br',
        heroImage: taywanLogo,
        context: "Este projeto foi criado com o intuito de unificar todos os serviços e tabelas do Taywan em um site profissional que passasse autoridade e credibilidade. Além disso, atuei na gestão de redes sociais (design, edição de vídeo e posts) e desenvolvi um aplicativo exclusivo, estilo mfit, para que os alunos pudessem ter uma experiência premium na gestão de treinos e nutrição.",
        resultsDescription: "Resultados de Posicionamento",
        strategy: [
            "Arquitetura de Informação para Serviços",
            "Gestão Completa de Redes Sociais e Vídeos",
            "Desenvolvimento de Aplicativo Próprio de Treinos",
            "Design Focado em Autoridade Profissional",
            "Otimização de Conversão para Agendamentos"
        ],
        metrics: [
            {
                value: 'App',
                label: 'Plataforma Própria',
                highlight: 'Gestão de Treino e Nutrição',
                featured: true
            },
            {
                value: 'Social',
                label: 'Conteúdo Premium',
                highlight: 'Reels e Posts de alta conversão'
            }
        ],
        highlight: 'A união do site, redes sociais e aplicativo próprio transformou o Taywan Nascimento em uma verdadeira grife no mercado fitness, retendo alunos e atraindo novos clientes com um posicionamento impecável.',
        gallery: [
            {
                src: tw1,
                title: 'Estratégia de Redes Sociais',
                alt: 'Carrossel Taywan Nascimento 1'
            },
            {
                src: tw2,
                title: 'Estratégia de Redes Sociais',
                alt: 'Carrossel Taywan Nascimento 2'
            },
            {
                src: tw3,
                title: 'Estratégia de Redes Sociais',
                alt: 'Carrossel Taywan Nascimento 3'
            },
            {
                src: tw4,
                title: 'Estratégia de Redes Sociais',
                alt: 'Carrossel Taywan Nascimento 4'
            },
            {
                src: twBeforeAfter,
                title: 'Evolução Visual (Antes e Depois)',
                alt: 'Comparativo do Instagram Antes e Depois'
            },
            {
                src: twApp,
                title: 'Aplicativo Próprio',
                alt: 'Interface do Aplicativo Exclusivo Taywan Nascimento'
            }
        ]
    },
    'recanto-feijoeiro': {
        id: 'recanto-feijoeiro',
        title: 'Rebranding Visual e Experiência Digital',
        subtitle: 'Recanto Feijoeiro',
        sector: 'Gastronomia',
        listDesc: 'Rebranding completo, gestão de redes sociais, organização de destaques e criação de cardápio digital interativo.',
        siteUrl: 'https://www.recantofeijoeiro.com.br',
        heroImage: recantoLogo,
        context: "O Recanto Feijoeiro precisava modernizar sua presença digital e melhorar a experiência de consumo dos clientes. Atuei no rebranding completo do visual da marca, cuidando do design dos posts e organização estratégica dos destaques no Instagram. Além disso, desenvolvi um cardápio digital prático e esteticamente atraente para facilitar os pedidos.",
        resultsDescription: "Impacto no Posicionamento",
        strategy: [
            "Rebranding Visual Completo",
            "Gestão de Redes Sociais e Planejamento de Posts",
            "Organização Estratégica de Destaques",
            "Desenvolvimento de Cardápio Digital Interativo"
        ],
        metrics: [
            {
                value: 'Brand',
                label: 'Rebranding',
                highlight: 'Identidade visual modernizada',
                featured: true
            },
            {
                value: 'Digital',
                label: 'Experiência do Cliente',
                highlight: 'Cardápio ágil e responsivo'
            }
        ],
        highlight: 'A nova identidade do Recanto Feijoeiro e a facilidade do cardápio digital elevaram a percepção de valor da marca, tornando o processo de escolha dos clientes muito mais fluido e alinhado com um visual apetitoso.',
        gallery: [
            {
                src: recanto1,
                title: 'Nova Identidade Visual',
                alt: 'Visual atualizado do Recanto Feijoeiro'
            },
            {
                src: recanto2,
                title: 'Cardápio Digital',
                alt: 'Interface do Cardápio Digital Interativo'
            },
            {
                src: recanto3,
                title: 'Gestão de Redes Sociais',
                alt: 'Artes e destaques do Instagram'
            }
        ]
    },
    'teo-motos': {
        id: 'teo-motos',
        title: 'Aceleração de Vendas Digitais',
        subtitle: 'Téo Motos',
        sector: 'Setor Automotivo',
        listDesc: 'Rebranding visual, desenvolvimento de site, gestão de redes sociais e campanhas de tráfego pago.',
        siteUrl: 'https://www.teomotos.com.br',
        heroImage: teoLogo,
        context: "O objetivo com a Téo Motos foi criar uma verdadeira máquina de captação digital. O trabalho abrangeu um ecossistema 360º: rebranding visual da marca, criação de um site voltado para conversão, gestão diária de redes sociais (agregando valor ao estoque) e estratégias agressivas de tráfego pago para geração de leads qualificados.",
        resultsDescription: "Resultados de Vendas e Posicionamento",
        strategy: [
            "Desenvolvimento de Website Otimizado",
            "Rebranding Visual e Nova Identidade",
            "Gestão Profissional de Redes Sociais",
            "Campanhas de Tráfego Pago (Geração de Leads)"
        ],
        metrics: [
            {
                value: 'Leads',
                label: 'Tráfego Pago',
                highlight: 'Campanhas de alta conversão',
                featured: true
            },
            {
                value: '360º',
                label: 'Atuação Completa',
                highlight: 'Site, Social Media e Anúncios'
            }
        ],
        highlight: 'Ao unir um site rápido, tráfego pago estratégico e uma vitrine impecável nas redes sociais, a Téo Motos consolidou uma presença digital focada 100% em conversão e fechamento de negócios.',
        gallery: [
            {
                src: teo1,
                title: 'Presença Digital',
                alt: 'Visual das redes sociais da Téo Motos'
            },
            {
                src: teo2,
                title: 'Capa e Design de Reels',
                alt: 'Estratégia de conteúdo em vídeo'
            },
            {
                src: teo3,
                title: 'Website de Conversão',
                alt: 'Catálogo digital de motos otimizado'
            }
        ]
    }
};
