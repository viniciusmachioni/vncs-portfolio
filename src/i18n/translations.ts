import type { Lang } from "@/i18n/LanguageContext";

/**
 * Textos do site em PT e EN. Marcação mínima dentro das strings, renderizada por `rico()`:
 * `*palavra*` vira destaque em vermelho e `**palavra**` vira <strong>.
 */
export interface Caso {
  n: string;
  titulo: string;
  texto: string;
  link: string;
  linkSr: string;
  figcaption: string;
}

export interface Dictionary {
  skip: string;
  nav: {
    marca: string;
    rotulo: string;
    links: { href: string; label: string }[];
    cv: string;
    cvSr: string;
  };
  idioma: string;
  cursor: { ver: string; abrir: string; codigo: string; escrever: string };
  hero: {
    olho: string;
    status: string;
    intro: string;
    verProjetos: string;
    baixarCv: string;
    cvSr: string;
    fotoAlt: string;
    rolar: string;
  };
  faixas: [string[], string[]];
  manifesto: { anot: string; texto: string };
  projetos: {
    anot: string;
    titulo: string;
    dica: string;
    tecnologias: string;
    repetir: string;
    repetirSr: string;
    casos: [Caso, Caso, Caso];
    lcp: { alvo: string; meta: string; sep: string };
    certeon: { numeros: string[]; questao: string; prova: string; aviso: string; avisoTexto: string };
    ally: { aba: string; elementos: string; fonte: string };
    outrosAnot: string;
    outros: { d: string; link: string; sr: string }[];
  };
  sobre: {
    fantasma: string;
    anot: string;
    titulo: string;
    paragrafos: string[];
    ficha: { dt: string; dd: string }[];
    stackAnot: string;
    stackRotulo: string;
  };
  contato: {
    anot: string;
    titulo: string;
    whatsappMsg: string;
    novaAba: string;
    cv: string;
    cvSr: string;
  };
  rodape: { anot: string; topo: string };
  cvPath: string;
  seo: {
    title: string;
    description: string;
    keywords: string[];
    twitterDescription: string;
  };
}

export const translations: Record<Lang, Dictionary> = {
  pt: {
    skip: "Pular para o conteúdo",
    nav: {
      marca: "Vinicius Machioni, voltar ao início",
      rotulo: "Navegação principal",
      links: [
        { href: "#projetos", label: "Projetos" },
        { href: "#sobre", label: "Sobre" },
        { href: "#contato", label: "Contato" },
      ],
      cv: "Currículo",
      cvSr: " em PDF",
    },
    idioma: "Idioma",
    cursor: { ver: "Ver", abrir: "Abrir", codigo: "Código", escrever: "Escrever" },
    hero: {
      olho: "Front-end engineer · React, Next.js e TypeScript",
      status: "Disponível para vagas remotas",
      intro:
        "Construo interfaces *rápidas* e *acessíveis*, e desço até a API, o banco e o deploy quando a funcionalidade pede.",
      verProjetos: "Ver projetos",
      baixarCv: "Baixar currículo",
      cvSr: " em PDF",
      fotoAlt: "Vinicius Machioni, de camisa branca, olhando para a câmera",
      rolar: "Role",
    },
    faixas: [
      ["Performance", "Acessibilidade", "React", "Next.js", "TypeScript"],
      ["LCP < 2 s", "WCAG 2.1", "Node.js", "PostgreSQL", "Playwright"],
    ],
    manifesto: {
      anot: "Como eu trabalho",
      texto:
        "Front-end que não para na borda. Eu cuido do *milissegundo* que a página leva para aparecer, de quem navega *sem mouse* e do código que outra pessoa vai manter depois de mim. Interface que exclui usuário é interface quebrada.",
    },
    projetos: {
      anot: "01 / Projetos",
      titulo: "Três estudos de caso",
      dica: "continue rolando →",
      tecnologias: "Tecnologias",
      repetir: "Repetir",
      repetirSr: " a demonstração",
      casos: [
        {
          n: "01 · Portal institucional",
          titulo: "PUC Minas Poços",
          texto:
            "Reestruturação do portal da universidade, hoje no ar e em uso por alunos, professores e candidatos. Com lazy loading e uma nova estratégia de renderização, o LCP das páginas principais caiu para **menos de 2 s**, sobre uma base de componentes que o time adotou.",
          link: "Ver o site",
          linkSr: " da PUC Minas Poços (abre em nova aba)",
          figcaption:
            "O portal da PUC Minas Poços carrega enquanto o LCP cai de 9 segundos para menos de 2.",
        },
        {
          n: "02 · Produto próprio",
          titulo: "Certeon",
          texto:
            "Banco de questões para provas de residência médica. Ingere provas em PDF, estuda com repetição espaçada e avisa quando a conduta cobrada na prova já mudou numa diretriz mais nova.",
          link: "Ver o site",
          linkSr: " do Certeon (abre em nova aba)",
          figcaption:
            "Demonstração: uma questão é respondida, corrigida, e aparece o aviso de que a diretriz mudou.",
        },
        {
          n: "03 · SaaS de acessibilidade",
          titulo: "Ally-AI",
          texto:
            "Um motor sobre Chrome headless, com Puppeteer e axe-core, aponta falhas de contraste, ARIA e foco de teclado (WCAG 2.1). Depois o Gemini transforma cada violação numa correção de código concreta. Rodei no meu portfólio antigo: **90 elementos** com contraste abaixo do mínimo, todos por causa do roxo.",
          link: "Ver o código",
          linkSr: " do Ally-AI no GitHub (abre em nova aba)",
          figcaption:
            "Auditoria real do meu portfólio antigo feita pelo Ally-AI: 90 elementos com contraste abaixo de 4,5 para 1. O botão roxo, com 4,23 para 1, recebe a correção sugerida pelo Gemini e passa a 7 para 1.",
        },
      ],
      lcp: { alvo: "elemento LCP", meta: "meta 2,5 s", sep: "," },
      certeon: {
        numeros: ["questões no acervo", "diretrizes monitoradas", "especialidades", "temas"],
        questao: "Questão 42",
        prova: "Prova de 2019",
        aviso: "Diretriz atualizada",
        avisoTexto: "A conduta cobrada nesta prova mudou em 2024.",
      },
      ally: {
        aba: "machioni.dev.br · versão antiga",
        elementos: "elementos",
        fonte: "Correção sugerida pelo Gemini · prioridade alta",
      },
      outrosAnot: "Outros projetos",
      outros: [
        {
          d: "Board colaborativo com sincronização via WebSocket e testes Playwright com duas sessões ao mesmo tempo.",
          link: "Código",
          sr: " do Flowboard (abre em nova aba)",
        },
        {
          d: "Motor de agendamento que calcula a disponibilidade no servidor e impede reserva dupla em tempo real.",
          link: "Código",
          sr: " do Slotly (abre em nova aba)",
        },
        {
          d: "CRM em produção para uma agência de viagens: leads, status e painel de métricas.",
          link: "Site",
          sr: " da Viaja + Com Chris (abre em nova aba)",
        },
      ],
    },
    sobre: {
      fantasma: "Sobre",
      anot: "02 / Sobre",
      titulo: "Desde 2023 em produção, *do pixel ao deploy*",
      paragrafos: [
        "Construo aplicações web em produção desde 2023 com React, Next.js e TypeScript, com foco em performance, acessibilidade e código que outra pessoa consegue manter depois de mim.",
        "Hoje faço o front-end React do IAtrix, uma plataforma SaaS de gestão integrada a um back-end em C# e .NET. Antes, liderei a reestruturação do portal da PUC Minas Poços de Caldas.",
        "Quando a interface precisa de uma API, de tempo real ou de um modelo de dados que faça sentido, eu construo. Foi assim que nasceram o Ally-AI e o Certeon.",
      ],
      ficha: [
        { dt: "Função", dd: "Front-end engineer" },
        { dt: "Agora", dd: "Front-end React do IAtrix" },
        {
          dt: "Formação",
          dd: "Ciência da Computação, PUC Minas. Pós em Arquitetura de Software, Ciência de Dados e Cybersecurity, em andamento",
        },
        { dt: "Idiomas", dd: "Português nativo, inglês avançado" },
        { dt: "Disponível", dd: "Vagas 100% remotas: CLT, PJ ou contractor" },
      ],
      stackAnot: "Stack",
      stackRotulo: "Tecnologias principais",
    },
    contato: {
      anot: "03 / Contato",
      titulo: "Tem uma vaga ou um projeto? *Vamos conversar.*",
      whatsappMsg: "Olá, vim pelo seu site e gostaria de conversar",
      novaAba: " (abre em nova aba)",
      cv: "Currículo",
      cvSr: " em PDF",
    },
    rodape: { anot: "Respeita movimento reduzido · feito à mão", topo: "Voltar ao topo" },
    cvPath: "/CV-Vinicius-Machioni-PT.pdf",
    seo: {
      title: "Vinicius Machioni | Front-End Engineer",
      description:
        "Front-End Engineer com React, Next.js e TypeScript desde 2023, focado em acessibilidade WCAG 2.1 e Core Web Vitals, e full-stack quando a funcionalidade exige.",
      keywords: [
        "Front-End Engineer",
        "Desenvolvedor Front-End",
        "Engenheiro de Software",
        "React",
        "Next.js",
        "TypeScript",
        "Node.js",
        "Acessibilidade Web",
        "WCAG 2.1",
        "Core Web Vitals",
        "Desenvolvedor Full-Stack",
        "Vinicius Machioni",
      ],
      twitterDescription:
        "Front-End Engineer com React, Next.js e TypeScript, focado em acessibilidade WCAG 2.1 e performance com Core Web Vitals.",
    },
  },
  en: {
    skip: "Skip to content",
    nav: {
      marca: "Vinicius Machioni, back to the top",
      rotulo: "Main navigation",
      links: [
        { href: "#projetos", label: "Projects" },
        { href: "#sobre", label: "About" },
        { href: "#contato", label: "Contact" },
      ],
      cv: "Résumé",
      cvSr: " (PDF)",
    },
    idioma: "Language",
    cursor: { ver: "View", abrir: "Open", codigo: "Code", escrever: "Write" },
    hero: {
      olho: "Front-end engineer · React, Next.js and TypeScript",
      status: "Open to remote roles",
      intro:
        "I build *fast*, *accessible* interfaces, and go down to the API, the database and the deploy when the feature calls for it.",
      verProjetos: "See projects",
      baixarCv: "Download résumé",
      cvSr: " (PDF)",
      fotoAlt: "Vinicius Machioni, in a white shirt, looking at the camera",
      rolar: "Scroll",
    },
    faixas: [
      ["Performance", "Accessibility", "React", "Next.js", "TypeScript"],
      ["LCP < 2 s", "WCAG 2.1", "Node.js", "PostgreSQL", "Playwright"],
    ],
    manifesto: {
      anot: "How I work",
      texto:
        "Front-end that doesn't stop at the edge. I care about the *millisecond* a page takes to show up, about people who browse *without a mouse*, and about the code someone else will maintain after me. An interface that excludes users is a broken interface.",
    },
    projetos: {
      anot: "01 / Projects",
      titulo: "Three case studies",
      dica: "keep scrolling →",
      tecnologias: "Technologies",
      repetir: "Replay",
      repetirSr: " the demo",
      casos: [
        {
          n: "01 · University portal",
          titulo: "PUC Minas Poços",
          texto:
            "Rebuild of the university's portal, now live and used by students, faculty and applicants. With lazy loading and a new rendering strategy, the main pages' LCP dropped to **under 2 s**, on top of a component base the team adopted.",
          link: "Visit the site",
          linkSr: " of PUC Minas Poços (opens in a new tab)",
          figcaption:
            "The PUC Minas Poços portal loads while the LCP drops from 9 seconds to under 2.",
        },
        {
          n: "02 · My own product",
          titulo: "Certeon",
          texto:
            "Question bank for medical residency exams. It ingests exams from PDF, schedules study with spaced repetition and warns you when the answer an exam expects has changed in a newer guideline.",
          link: "Visit the site",
          linkSr: " of Certeon (opens in a new tab)",
          figcaption:
            "Demo: a question is answered and graded, then a notice shows that the guideline has changed.",
        },
        {
          n: "03 · Accessibility SaaS",
          titulo: "Ally-AI",
          texto:
            "An engine on headless Chrome, with Puppeteer and axe-core, flags contrast, ARIA and keyboard focus failures (WCAG 2.1). Then Gemini turns each violation into a concrete code fix. I ran it on my old portfolio: **90 elements** below the minimum contrast, all because of the purple.",
          link: "See the code",
          linkSr: " of Ally-AI on GitHub (opens in a new tab)",
          figcaption:
            "A real Ally-AI audit of my old portfolio: 90 elements below 4.5 to 1 contrast. The purple button, at 4.23 to 1, gets the fix Gemini suggested and reaches 7 to 1.",
        },
      ],
      lcp: { alvo: "LCP element", meta: "target 2.5 s", sep: "." },
      certeon: {
        numeros: ["questions in the bank", "guidelines tracked", "specialties", "topics"],
        questao: "Question 42",
        prova: "2019 exam",
        aviso: "Guideline updated",
        avisoTexto: "The answer this exam expects changed in 2024.",
      },
      ally: {
        aba: "machioni.dev.br · old version",
        elementos: "elements",
        fonte: "Fix suggested by Gemini · high priority",
      },
      outrosAnot: "Other projects",
      outros: [
        {
          d: "Collaborative board synced over WebSocket, with Playwright tests running two sessions at once.",
          link: "Code",
          sr: " of Flowboard (opens in a new tab)",
        },
        {
          d: "Scheduling engine that computes availability on the server and blocks double booking in real time.",
          link: "Code",
          sr: " of Slotly (opens in a new tab)",
        },
        {
          d: "Production CRM for a travel agency: leads, status tracking and a metrics dashboard.",
          link: "Site",
          sr: " of Viaja + Com Chris (opens in a new tab)",
        },
      ],
    },
    sobre: {
      fantasma: "About",
      anot: "02 / About",
      titulo: "In production since 2023, *from pixel to deploy*",
      paragrafos: [
        "I've been building production web apps since 2023 with React, Next.js and TypeScript, focused on performance, accessibility and code someone else can maintain after me.",
        "Today I build the React front-end of IAtrix, a management SaaS platform backed by C# and .NET. Before that, I led the rebuild of PUC Minas Poços de Caldas' portal.",
        "When the interface needs an API, real-time updates or a data model that makes sense, I build it. That's how Ally-AI and Certeon came to be.",
      ],
      ficha: [
        { dt: "Role", dd: "Front-end engineer" },
        { dt: "Now", dd: "React front-end at IAtrix" },
        {
          dt: "Education",
          dd: "B.Sc. in Computer Science, PUC Minas. Postgraduate studies in Software Architecture, Data Science and Cybersecurity, in progress",
        },
        { dt: "Languages", dd: "Native Portuguese, advanced English" },
        { dt: "Available", dd: "Fully remote roles: full-time, contractor or freelance" },
      ],
      stackAnot: "Stack",
      stackRotulo: "Main technologies",
    },
    contato: {
      anot: "03 / Contact",
      titulo: "Got a role or a project? *Let's talk.*",
      whatsappMsg: "Hi, I found your website and would like to talk",
      novaAba: " (opens in a new tab)",
      cv: "Résumé",
      cvSr: " (PDF)",
    },
    rodape: { anot: "Respects reduced motion · handmade", topo: "Back to top" },
    cvPath: "/CV-Vinicius-Machioni-EN.pdf",
    seo: {
      title: "Vinicius Machioni | Front-End Engineer",
      description:
        "Front-End Engineer with React, Next.js and TypeScript since 2023, focused on WCAG 2.1 accessibility and Core Web Vitals, and full-stack when the feature demands it.",
      keywords: [
        "Front-End Engineer",
        "Front-End Developer",
        "Software Engineer",
        "React",
        "Next.js",
        "TypeScript",
        "Node.js",
        "Web Accessibility",
        "WCAG 2.1",
        "Core Web Vitals",
        "Full-Stack Developer",
        "Vinicius Machioni",
      ],
      twitterDescription:
        "Front-End Engineer with React, Next.js and TypeScript, focused on WCAG 2.1 accessibility and performance with Core Web Vitals.",
    },
  },
};
