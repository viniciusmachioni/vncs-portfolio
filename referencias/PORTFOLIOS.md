# Referências de portfólio (pesquisa de 30/11/2026)

Os sites foram vistos de verdade, não escolhidos pelo nome: cada um foi aberto no Chrome e gravado em 12 quadros, 5 durante o carregamento e 7 durante a rolagem. As tiras ficam em `Downloads/landing/referencias/capturas/dev-<slug>/movimento.jpg`, junto dos prints e do `tokens.json` (cores, fontes e pistas de GSAP, Lenis e Three.js) gerados pelo `tools/refshot.mjs` do landing.

**Servem para estudar o efeito, não para copiar.** A regra do `REDESIGN.md` continua valendo: Lighthouse mobile ≥ 95, LCP ≤ 2 s e movimento reduzido.

## O que a pesquisa mostrou

- **Quase todo portfólio premiado faz o visitante esperar.** Tem contador de 0 a 100% (Carter, Nathan Trost, Amos, Bricelab, Andrew Reff), botão "START" ou "segure para entrar" (Minh Pham, Henry Heffernan, Jesse Zhou, Bricelab) e WebGL logo na abertura. É isso que impressiona no Awwwards, mas reprova em LCP. **Aí está a brecha do post:** causar o "uau" sem tela de carregamento.
- **Os melhores têm uma ideia só, tirada da pessoa.** Andrew Reff usa o golfe ("design de produto é gestão de campo", cada estudo de caso é um buraco). Arc usa uma TV de tubo com fitas. Bricelab é um laboratório. A animação serve à metáfora, não o contrário.
- **Os portfólios de engenheiro mais respeitados são quase estáticos** (Brittany Chiang, Emil Kowalski, Delba, Anthony Fu, Logan Liffick). O recrutador lê em 10 s. O nosso precisa das duas coisas: o "uau" na primeira dobra e uma leitura limpa logo depois.

## Os melhores (por ordem de quanto servem para nós)

| # | Site | O que ele faz | O que aproveitar |
|---|---|---|---|
| 1 | [andrewreff.com](https://andrewreff.com/) | Metáfora do golfe do começo ao fim. Hero em 3D de um campo visto de cima, a frase "Product design is course management" sobe numa diagonal neon, e os estudos de caso viram uma trilha horizontal ("The front nine", buracos 1 a 9) com cartões | **Uma metáfora própria amarrando tudo** e estudos de caso como trilha numerada. A melhor referência de conceito |
| 2 | [mikematas.com](https://mikematas.com/) | A rolagem vertical anda numa linha do tempo horizontal de aparelhos, e o ano no canto (2026 → 2007) muda junto. Leve, sem tela de carregamento | **Linha do tempo com o ano mudando ao rolar.** Fácil de fazer com `animation-timeline` e barata |
| 3 | [rauno.me](https://rauno.me) | Cartões lado a lado com tipografia gigante cortada ("Devouring Details", "Craft", "Projects") e formas de cor chapada (círculo amarelo e laranja, cursor pixelado). A rolagem vertical move tudo na horizontal | Tipografia enorme como imagem, cor chapada, editorial e leve |
| 4 | [diegogomes.nl](https://diegogomes.nl/) | Abertura com grade de prancheta (cruzes e medidas), "HELLO" → "I'M" → "NEXT GEN CREATIVE" com a silhueta dele recortada, e a cor invertendo a cada etapa. Tem botão "Skip intro" | **Grade de prancheta com medidas** (combina com "a interface se monta") e texto que troca dentro de uma forma |
| 5 | [arcmarumo.com](https://www.arcmarumo.com/) | TV de tubo (vinheta, linhas de varredura, relógio "00:00:00") com carrossel 3D de capas dos projetos em arco. Site do Dia no Awwwards em 29/11/2026 | Moldura de objeto físico e carrossel em arco. O carregamento é pesado |
| 6 | [matvoyce.tv](https://matvoyce.tv) | Tipografia cinética: um contador (000 → 035 → 070 → 100) que vira "MAT VOYCE", com letras esticando e se recombinando conforme rola | **Números que contam e viram palavra.** Casa com o 9 s → 2 s da PUC |
| 7 | [carterogunsola.com](https://carterogunsola.com) | Contador de carregamento, peças 3D flutuando em volta e o projeto do centro trocando na rolagem (nome, ano, "View project") | Projeto central que troca, com o resto orbitando |
| 8 | [harryjatkins.com](https://harryjatkins.com/) | Nome gigante "HARRY ATKINS" que se recolhe para "H A" ao rolar, e uma grade de projetos tipo catálogo | O nome que se recolhe e vira o logo do cabeçalho. Barato e marcante |
| 9 | [juanmoraromero.com](https://juanmoraromero.com) | Formas geométricas que montam o logo, foto e manifesto em tipografia grande, faixa de projetos com recortes. **Mesma stack nossa: Next.js 16, React 19, Tailwind 4 e GSAP** ([estudo de caso no Codrops](https://tympanus.net/codrops/2026/10/22/juan-mora-romero-portfolio/)) | Prova de que essa stack segura um portfólio premiado. Vale ler o estudo de caso |
| 10 | [gregorcollienne.com](https://gregorcollienne.com/) | As fotos saem do centro, se espalham e flutuam em parallax em volta do nome | Peças que se espalham a partir de um ponto (entrada do hero) |
| 11 | [nathantrost.com](https://www.nathantrost.com/) | Glitch RGB nas transições, contador "92 / 100" distorcido e projetos entrando com ruído | Glitch como transição. Usar pouco |
| 12 | [aristidebenoist.com](https://aristidebenoist.com) | Faixas verticais de fotos (efeito sanfona) que deslizam e acendem uma por vez | Lista compacta de projetos em faixas |
| 13 | [amoscimpean.com](https://amoscimpean.com) | Monograma em WebGL com brilho azul e laranja, título serifado e projetos em mockups de cinema (satélite, notebook, celular) | Apresentar os projetos em mockup bem iluminado |
| 14 | [au-rel.io](https://au-rel.io) | Barra de navegação em pílula que se estica e mosaico denso de experimentos | Navegação que se monta |
| 15 | [animaticss.com](https://animaticss.com) | Letras em pontos de LED vermelho e um texto que cresce ao rolar ("DESARROLLO WEB A MEDIDA" → "WEB") | Texto que dá zoom até sobrar uma palavra |
| 16 | [andreizagainov.com](https://andreizagainov.com) | Em PT-BR. Figuras de holograma em wireframe sobre cidades, com o ano mudando por seção (2026 → 2126 → 2226) | Exemplo brasileiro com conceito forte. Atenção: as imagens parecem geradas por IA |
| 17 | [bricelab.dev](https://www.bricelab.dev/) | Laboratório 3D inteiro: carregamento em %, piso metálico iluminado, cubo de wireframe e "segure para entrar" | O mais "experiência". Contraexemplo de desempenho: nada aparece antes de carregar o 3D |
| 18 | [robbowen.digital](https://robbowen.digital) | Autorretrato em traço que se desenha (SVG) e ilustrações de linha por projeto | O traço que se desenha, barato e acessível |
| 19 | [jhey.dev](https://jhey.dev) | Página simples com mascote, assinatura que se desenha e detalhes escondidos | Micro-interações como assinatura |
| 20 | [joshwcomeau.com](https://www.joshwcomeau.com) | Lúdico: arco-íris "JOY" que se forma, nuvens e um som em cada interação | Personalidade nos detalhes |
| 21 | [lynnandtonic.com](https://lynnandtonic.com) | CSS puro, redesenhado todo ano, com surpresas ao redimensionar a janela | CSS como forma de expressão |

**Contraponto (leitura rápida, nota alta):** [brittanychiang.com](https://brittanychiang.com) (duas colunas com navegação fixa e destaque no hover; o portfólio de front-end mais copiado), [emilkowal.ski](https://emilkowal.ski), [delba.dev](https://delba.dev), [antfu.me](https://antfu.me) e [loganliffick.com](https://loganliffick.com).

**Descartados depois de olhar:** dennissnellenberg.com (não abriu no Chrome automatizado), minhpham.design, henryheffernan.com e jesse-zhou.com (tela de "START" antes de qualquer coisa), cassie.codes (hoje é um recado de despedida), mattfarley.ca e olaolu.dev (padrão demais), p5aholic.me (só fundo generativo), jjettas.com (site de atleta, não de dev) e cathydolle.com (bonito, mas de direção de arte de moda).

## Galerias para continuar garimpando

- [recent.design](https://recent.design): curadoria diária de design, com filtros Web e Motion. A seção [Websites](https://recent.design/websites) rendeu Gregor Collienne, Harry Atkins, Mike Matas e Juan Mora. Pelo título, valem ver estas micro-interações (não abri os vídeos): *Portfolio Timeline with Previews*, *Scroll Text Disintegration*, *Type Flicker Animation*, *Eraser Interaction* e *Variable Font Motion Studies*.
- [Awwwards: Developer](https://www.awwwards.com/websites/developer/) e [Portfolio](https://www.awwwards.com/websites/portfolio/), para os prêmios recentes.
- [Codrops, tag portfolio](https://tympanus.net/codrops/tag/portfolio/): estudos de caso com o código explicado.
- [emmabostian/developer-portfolios](https://github.com/emmabostian/developer-portfolios): 2.125 portfólios. Serve mais para volume do que para curadoria.
- [scrolltide.co](https://www.scrolltide.co): biblioteca paga de seções com animação ligada à rolagem, em formato de prompt para IA. Vale olhar os padrões, mas copiar de lá faz o site parecer genérico de novo. O MCP só funciona nos planos anual e vitalício.

## Ideias que nasceram daqui (para as 2 ou 3 direções do REDESIGN)

1. **"A página que se mede"** (Mat Voyce + Mike Matas + o letreiro split-flap do VMCC): os números contam no hero e os estudos de caso são "auditorias". A PUC aparece como um cronômetro que encolhe de 9 s para menos de 2 s ao rolar, e o Ally-AI como uma violação que vira correção. Conta a história de performance e acessibilidade dele.
2. **"A interface se monta"** (Diego Gomes + Rauno + Gregor): grade de prancheta com medidas, peças encaixando a partir do centro e o nome gigante que se recolhe no logo (Harry Atkins).
3. **"Trilha de estudos de caso"** (Andrew Reff + Mike Matas): uma metáfora própria, com os projetos como etapas numa linha horizontal e o ano ou o número da etapa mudando com a rolagem.
