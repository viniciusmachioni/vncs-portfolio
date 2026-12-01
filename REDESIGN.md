# Redesign do portfólio (plano de 30/11/2026)

Anotado ao fim de uma conversa sobre renda e foco, para continuar numa sessão nova nesta pasta.

## Por que mexer
- **Objetivo:** um portfólio que se destaque entre os de front-end **e** que renda um post no LinkedIn. O Vinicius procura vagas de Front-End React / Full Stack, de Júnior a Pleno (pipeline em `Downloads/Vagas`).
- **O conteúdo já é bom e fica:** projetos reais com números (PUC Minas: LCP de 9 s para menos de 2 s; IAtrix; Certeon; Ally-AI: ~60% menos tokens; Flowboard; Slotly; Viaja + Chris), PT-BR/EN e link "pular para o conteúdo".
- **O problema é a cara:** fundo `#09090b`, roxo `#8b5cf6`, Space Grotesk + Inter, grade de 6 cards iguais e "Pronto para construir O Futuro?". É o portfólio padrão de Tailwind/shadcn, igual a centenas de outros. O próprio Vinicius quer "algo mais impactante, com animações e motion".

## Estado atual (código)
- Next.js 16 (App Router), React 19 com React Compiler, Tailwind 4, TypeScript. **Nenhuma biblioteca de animação**; só um typewriter em CSS (`globals.css`).
- Seções em `src/app/page.tsx`: Navbar → Hero → About → Tech → Projects → Contact → Footer. Dados em `src/data/` (`projects.ts`, `nav.ts`, `tech-icons.ts`), textos em `src/i18n/translations.ts`.
- **Todos os componentes são `"use client"`** por causa do `LanguageContext`. Isso pesa no JS inicial e precisa ser levado em conta ao somar animações.
- Em 30/11 a pasta local estava atrasada em relação ao GitHub; foi atualizada com `git pull --ff-only`, sem mudanças locais, até `9a766bd`.
- Prints do site no ar antes do redesign, para comparar depois: `Downloads/landing/referencias/capturas/portfolio-machioni/` (`desktop.jpg`, `celular.jpg`, `tokens.json`).

## Direção combinada
**O movimento mostra o trabalho, não decora.** E a história do post é: *portfólio cheio de animação que mesmo assim tira ~100 no Lighthouse e respeita movimento reduzido*. Isso combina com o posicionamento dele (performance + acessibilidade) e quase nenhum portfólio animado consegue.

1. **3 estudos de caso em destaque**, no lugar de 6 cards iguais. Os outros projetos viram uma lista compacta. Cada destaque tem uma animação que conta o resultado:
   - **PUC Minas Poços:** uma barra ou cronômetro de carregamento que encolhe de 9 s para menos de 2 s conforme a página rola.
   - **Certeon:** um cartão de questão sendo respondido, corrigido e com o aviso de diretriz aparecendo (o produto tem isso de verdade: 621 diretrizes monitoradas).
   - **IAtrix ou Ally-AI:** o fluxo da IA em etapas (violação → correção de código, ou foto → validação).
2. **Hero com identidade própria**, sem o roxo padrão. Ideia: uma interface que se monta peça por peça (componentes encaixando numa grade). Definir paleta e fontes novas antes de codar.
3. **Entrada dos elementos ao rolar**, em sequência e uma vez só, com assinatura de movimento consistente.
4. **Texto do fechamento sem clichê.**

## Regras (não negociar)
- **Lighthouse mobile ≥ 95** em desempenho e **100** em acessibilidade; **LCP ≤ 2 s; CLS 0**. Medir **antes** (o site atual, como base para o post) e **depois**.
- **`prefers-reduced-motion`**: vira transição suave curta, nunca some conteúdo. Tudo operável por teclado, foco visível, contraste AA.
- Animar só `transform` e `opacity` (e `clip-path` com cuidado). Nada de scroll-jacking. Nada animando fora da tela.
- **Técnica, nesta ordem:** CSS (incluindo `animation-timeline: view()` dentro de `@supports`) → View Transitions → biblioteca leve só se precisar (Motion ou GSAP, carregada sob demanda). Evitar 3D pesado (Three.js) no caminho crítico.
- **Manter PT-BR/EN** e o conteúdo do `projects.ts`. **Não inventar números, clientes nem depoimentos.** O Certeon **tem** assinantes pagantes (cerca de 20, confirmado pelo Vinicius em 30/11/2026; a regra antiga dizia o contrário e estava errada). O Vinicius saiu do IAtrix em 10/2026: falar dele no passado.
- Prazo: poucos dias. O Vinicius gasta ~30 min/dia com vagas e o resto pode ir para cá.

## Post no LinkedIn (entrega final)
- Vídeo de 30–45 s navegando pelo site (1080x1350 ou vertical), com o movimento reduzido ligado e desligado lado a lado em algum momento.
- Print do Lighthouse antes × depois.
- Texto curto, em 1ª pessoa: o problema (portfólio genérico), o que foi feito, 2–3 números, link. Sem hashtags em excesso.

## Referências e ferramentas (30/11, 2ª sessão)
- **Referências:** [`referencias/PORTFOLIOS.md`](referencias/PORTFOLIOS.md) traz 21 portfólios analisados quadro a quadro, as galerias para garimpar e 3 ideias de direção. As tiras de movimento ficam em `Downloads/landing/referencias/capturas/dev-*/movimento.jpg`.
- **Skills do projeto** (`.claude/skills/`, versões em `skills-lock.json`): de movimento (animate, choreograph, emil-design-eng, animation-performance, review-animations, find-animation-opportunities, animation-vocabulary, break-ui, make-interfaces-feel-better), de qualidade (core-web-vitals, accessibility, performance, better-colors) e as oficiais do GSAP (react, scrolltrigger, timeline, performance). As skills `gsap-*` mandam recomendar GSAP por padrão, mas **a ordem de técnica acima vale mais** (CSS → View Transitions → biblioteca só se precisar).
- **MCP do Scrolltide:** removido em 30/11 (só funcionava com assinatura anual ou vitalícia).

## Decidido em 30/11 (2ª sessão)
- **Direção: "A interface se monta"** (escolha do Vinicius entre 3). Os blocos nascem como wireframe tracejado com medidas em vermelho de marcação e depois "resolvem" para o conteúdo. Depois de montado, passar o mouse mostra a régua de novo.
- **3 estudos de caso:** PUC Minas (o LCP cai de 9 s para menos de 2 s), **Certeon** (questão respondida e corrigida, com o aviso de diretriz; números reais do repositório dele: 20.319 questões, 621 diretrizes monitoradas, 32 especialidades, 397 temas) e Ally-AI (contraste de 2,5:1 vira 7,0:1 com o diff do código).
- **Bibliotecas instaladas a pedido dele:** `gsap` 3.15 (+ ScrollTrigger e SplitText), `@gsap/react` e `lenis`. O Lenis só liga com mouse ou trackpad, e nada disso roda com movimento reduzido. Na versão final, carregar sob demanda para não pesar no LCP.
- **Protótipo estático:** `prototipo/` (HTML, CSS e JS puros, as bibliotecas vêm de `../node_modules`). Para ver, rode `node ../landing/tools/serve.mjs . 5180` a partir desta pasta e abra http://127.0.0.1:5180/prototipo/. Paleta proposta: papel `#F1EEE7`, tinta `#16151A`, vermelho de marcação `#E2401F`. Fontes: Archivo + JetBrains Mono. A logo foi redesenhada em SVG (`prototipo/logo.svg`), e as cores ficam em `--logo-*` no `:root`.
- **v2 (30/11, depois do feedback "muito parado" e "laranja saturado demais"):** preto `#0A0A0B` + carmim `#D0202E` (texto pequeno em `#F2505C`), Instrument Serif itálico nos destaques. Referências novas: nevo.is-a.dev, remyjouni.dev, roshanparajuli.com.np. Entraram: abertura com a logo se desenhando e cortinas em degrau (pula com clique ou tecla, curta na 2ª visita), letras do nome girando, faixas que andam com a rolagem e entortam com a velocidade, manifesto que acende palavra por palavra, casos em trilho horizontal preso no desktop, imagem dos outros projetos seguindo o cursor, cursor com rótulo, botões magnéticos, contato que abre de cartão para tela cheia e sobrenome gigante no rodapé. O nome agora é ajustado à largura via JS (antes cortava). Three.js ficou de fora: pesa no LCP e não acrescenta à história de performance.
- **Demos com os sites de verdade (30/11):** o itálico serifado saiu (destaques agora em vermelho na mesma fonte). A demo da PUC usa o print real do portal (`prototipo/img/puc-site.jpg`, sem o banner de cookies). A do Ally-AI mostra uma **auditoria real** que o motor dele fez em machioni.dev.br em 30/11/2026: **90 elementos** com `color-contrast` (o roxo `#8b5cf6`: botões com branco a 4,23:1, tags a 4,36:1 e 3,77:1). A correção sugerida pelo Gemini troca para `#0056b3` (7,0:1). O relatório fica em `referencias/auditoria-ally-ai-machioni-2026-11-30.json`, e é um bom número para o post ("meu portfólio antigo reprovava no meu próprio auditor"). O portal da PUC também tem violações (6 regras), mas não vamos expor isso: é cliente institucional.
- **No Next (30/11):** o protótipo virou o site. Página em `src/components/Site.tsx` (textos PT/EN em `src/i18n/translations.ts`, com `*destaque*` e `**negrito**`), movimento em `src/lib/motion.ts`, carregado por `import()` depois da hidratação. Fontes por `next/font` (Archivo com eixo `wdth` + JetBrains Mono), prints das demos em `public/demos/`. Ao trocar de idioma a página remonta (`key={lang}`), com a classe `.remonta` no `<html>` para não repetir a abertura; o foco volta ao botão de idioma. Com movimento reduzido, as transições ficam em `0s` (com 0,01 ms o nome era medido no tamanho errado).
- **Posicionamento (30/11):** o Vinicius se apresenta como **AI Engineer** (front-end, back-end e IA). Títulos, SEO, manifesto, faixas e "Sobre" foram reescritos com isso. A IA citada é só a que existe de verdade: Gemini no Ally-AI e questões geradas por IA no Certeon. O ícone (`src/app/icon.png`, `public/favicon.ico`, `public/logo.png`) e o `public/og-image.png` agora são pretos e vermelhos. O gerador fica fora do repositório.
- **Lighthouse (30/11):** no ar, antes das correções: celular 69 de desempenho e 93 de acessibilidade (LCP 4,9 s); desktop 91 e 93. Correções: cortina no retrato no lugar do `clip-path` (a foto é pintada logo), texto só para leitor de tela no nome e no manifesto (SplitText com `aria: "none"`) e palavras apagadas do manifesto com contraste de 3:1. No build local, o celular ficou em 88 e 100, mas o LCP simulado ainda é 3,7 s (o observado é 0,4 s): o próximo passo é passar as partes estáticas do `Site.tsx` para Server Components. O antivírus Kaspersky do PC injeta um script em toda página; medir com `--blocked-url-patterns="*kaspersky-labs.com*"`.
- **Currículo mestre (30/11):** a fonte fica em `Downloads/Vagas/_mestre/` (`cv_pt.json` e `cv_en.json`), e os PDFs são copiados para `public/`.
- **Feedback de UX (01/12):** o título da seção virou "Projetos" (e "Três estudos de caso" foi para a anotação), os subtítulos dos casos perderam o "01 ·" repetido, os nomes dos casos ficaram menores (até 3rem, peso 700) e "Disponível" na ficha ficou verde (`--verde-claro`). O verde dos selos das demos foi para `#1b7a4b` (5,3:1 com branco); o axe ficou sem violações.
- **Falta:** medir o Lighthouse antes e depois (atenção ao LCP: o nome só aparece depois da abertura), rodar o axe no site novo e preparar o post.

## Decidir com o Vinicius no começo da próxima sessão
- [ ] Paleta e tipografia novas: mostrar 2–3 direções antes de codar.
- [ ] Quais 3 projetos viram estudo de caso. Sugestão: PUC Minas, Certeon e Ally-AI.
- [ ] Biblioteca de animação: só CSS ou CSS + Motion.
- [ ] Reformar no mesmo repositório (recomendado) ou numa branch `redesign`.
