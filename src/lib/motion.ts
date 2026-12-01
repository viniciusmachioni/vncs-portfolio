/* Movimento do site. GSAP (ScrollTrigger + SplitText) orquestra, Lenis faz a rolagem macia.
   Chega por import() depois da hidratação, então não pesa no LCP.
   Regras: o HTML sem JS já é o estado final; movimento reduzido = fade curto, sem Lenis, sem cena presa,
   demos no estado final. Só animamos transform e opacity (clip-path em 2 lugares). Nada se mexe sozinho
   por mais de 5 s: as faixas andam com a rolagem. */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);

declare global {
  interface Window {
    __ok?: boolean;
  }
}

export function iniciar(raiz: HTMLElement): () => void {
  const html = document.documentElement;
  window.__ok = true;
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fino = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = raiz) => r.querySelector<T>(s)!;
  const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = raiz) => [...r.querySelectorAll<T>(s)];
  const fmt = new Intl.NumberFormat(raiz.dataset.lang === "en" ? "en-US" : "pt-BR");
  const sep = raiz.dataset.sep ?? ",";
  const fim = new AbortController();
  const on = { signal: fim.signal } as const;
  const observadores: IntersectionObserver[] = [];

  // ---------- Nome do tamanho exato da largura ----------
  const ajustar = () => {
    $$(".nome .linha").forEach((l) => {
      const ln = $(".ln", l);
      l.style.fontSize = "100px";
      const w = ln.getBoundingClientRect().width;
      // largura toda, mas sem passar de 1/4 da altura da tela (o resto do hero precisa caber)
      if (w) l.style.fontSize = `${Math.min(((100 * l.clientWidth) / w) * 0.985, innerHeight * 0.25)}px`;
    });
    const rn = $(".rodape-nome");
    rn.style.fontSize = "100px";
    const w = $(".ln", rn).getBoundingClientRect().width;
    if (w) rn.style.fontSize = `${((100 * rn.clientWidth) / w) * 0.98}px`;
  };
  ajustar();

  // Etiquetas de medida reais (o "dev mostrando a régua")
  const medir = () =>
    $$(".bloco").forEach((b) => {
      const r = b.getBoundingClientRect();
      b.dataset.tam = b.classList.contains("nome")
        ? `${parseFloat(getComputedStyle($(".linha", b)).fontSize).toFixed(0)}px`
        : `${Math.round(r.width)}×${Math.round(r.height)}`;
    });

  // Âncoras: rolagem macia + foco no destino (teclado e leitor de tela chegam junto)
  let lenis: Lenis | null = null;
  const irPara = (alvo: HTMLElement) => {
    if (lenis) lenis.scrollTo(alvo, { offset: 0, duration: 1.4 });
    else alvo.scrollIntoView({ behavior: reduz ? "auto" : "smooth" });
    if (!alvo.hasAttribute("tabindex")) alvo.setAttribute("tabindex", "-1");
    alvo.focus({ preventScroll: true });
  };
  raiz.addEventListener(
    "click",
    (e) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const alvo = document.getElementById(a.getAttribute("href")!.slice(1));
      if (!alvo) return;
      e.preventDefault();
      history.replaceState(null, "", a.getAttribute("href"));
      irPara(alvo);
    },
    on,
  );

  // ---------- Movimento reduzido: tudo aparece num fade curto, demos ficam no estado final ----------
  // (o mesmo vale se o JS chegou depois do plano B de 3 s: a página já está à mostra, não esconde de novo)
  if (reduz || !html.classList.contains("js")) {
    html.classList.remove("js");
    raiz.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: "ease-out" });
    requestAnimationFrame(ajustar);
    document.fonts?.ready.then(() => { if (!fim.signal.aborted) ajustar(); });
    addEventListener("load", ajustar, on);
    addEventListener("resize", ajustar, on);
    return () => fim.abort();
  }

  // ---------- Lenis: rolagem macia só com mouse/trackpad (no toque, a nativa já é boa) ----------
  const tick = (t: number) => lenis?.raf(t * 1000);
  if (fino) {
    lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
  }

  const EASE = "expo.out";
  const ctx = gsap.context(() => {
    const hero = $(".hero");
    const blocos = $$(".bloco", hero);
    const timers: number[] = [];
    const depois = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));

    // aria "none": o texto já tem cópia para leitor de tela (.sr) e o visual é aria-hidden.
    const nome1 = SplitText.create(".nome .linha:nth-child(2) .ln", { type: "chars", charsClass: "char", aria: "none" }).chars;
    const nome2 = SplitText.create(".nome .linha:nth-child(3) .ln", { type: "chars", charsClass: "char", aria: "none" }).chars;
    const rodape = SplitText.create(".rodape-nome .ln", { type: "chars", charsClass: "char", aria: "none" }).chars;

    // Os textos do hero entram por máscara, não por fade: em qualquer quadro o texto visível já tem a cor final
    // (o axe/Lighthouse mede contraste no meio da animação). No fim, tira a máscara para não cortar o anel de foco.
    function semMascara(this: gsap.core.Tween) { gsap.set(this.targets(), { clipPath: "none" }); }

    // ---------- HERO: grade desce, wireframes piscam, letras sobem girando, foto abre ----------
    const heroTl = gsap
      .timeline({ paused: true, defaults: { ease: EASE } })
      .to(".grade span", { scaleY: 1, duration: 1.3, ease: "power3.inOut", stagger: { each: 0.035, from: "center" } }, 0)
      .add(() => blocos.forEach((b, i) => depois(() => b.classList.add("wire"), i * 60)), 0.05)
      .set(".nome .ln", { visibility: "visible" }, 0)
      .from(nome1, { yPercent: 118, rotation: 9, transformOrigin: "0% 100%", duration: 1.25, stagger: 0.04 }, 0.02)
      .from(nome2, { yPercent: 118, rotation: 9, transformOrigin: "0% 100%", duration: 1.25, stagger: 0.04 }, 0.16)
      .to(".hero-topo > *", { clipPath: "inset(0% 0% 0% 0%)", y: 0, duration: 0.8, stagger: 0.08, onComplete: semMascara }, 0.35)
      .to(".retrato-cortina", { yPercent: -101, duration: 1.3, ease: "expo.inOut" }, 0.35)
      .to(".retrato img", { scale: 1, duration: 1.8, ease: "expo.out" }, 0.5)
      .to(".intro", { clipPath: "inset(0% 0% 0% 0%)", y: 0, duration: 0.9, onComplete: semMascara }, 0.55)
      .to(".ctas", { clipPath: "inset(0% 0% 0% 0%)", y: 0, duration: 0.9, onComplete: semMascara }, 0.65)
      .to(".rolar", { clipPath: "inset(0% 0% 0% 0%)", y: 0, duration: 0.9, onComplete: semMascara }, 0.8)
      .to(".mira", { opacity: 1, scale: 1, duration: 0.5, stagger: 0.05, ease: "back.out(2)" }, 1.1)
      .add(() => {
        blocos.forEach((b, i) => depois(() => b.classList.remove("wire"), 100 + i * 80));
        hero.classList.add("montado");
      }, 1.7);

    // ---------- ABERTURA: logo se desenha, cortinas preta e vermelha sobem em degraus ----------
    const ab = $(".abertura");
    // Ao remontar pela troca de idioma (classe .remonta), a abertura não toca de novo.
    if (html.classList.contains("remonta")) {
      ab.remove();
      heroTl.progress(1, true);
      hero.classList.add("montado");
    } else {
      const visto = sessionStorage.getItem("vm-ab");
      sessionStorage.setItem("vm-ab", "1");
      lenis?.stop();
      const abTl = gsap
        .timeline({ onComplete: () => { ab.remove(); lenis?.start(); } })
        .to(".ab-v", { strokeDashoffset: 0, duration: 0.85, ease: "power2.inOut" })
        .to(".ab-v", { fill: "#ece8e1", strokeOpacity: 0, duration: 0.3 }, "-=0.15")
        .from(".ab-f", { x: 90, opacity: 0, stagger: 0.06, duration: 0.55, ease: EASE }, "-=0.4")
        .from(".ab-nome span", { yPercent: 110, duration: 0.6, ease: EASE }, "<")
        .to(".ab-meio", { yPercent: -40, opacity: 0, duration: 0.45, ease: "power3.in" }, "+=0.2")
        .to(".ab-preto i", { yPercent: -100, duration: 0.85, ease: "expo.inOut", stagger: 0.06 }, "-=0.1")
        .to(".ab-red i", { yPercent: -100, duration: 0.85, ease: "expo.inOut", stagger: 0.06 }, "-=0.72")
        .add(() => { heroTl.play(); }, "-=0.6");
      if (visto) abTl.timeScale(2.2); // segunda visita na sessão: abertura curta
      const pular = () => abTl.progress(1);
      addEventListener("keydown", pular, { once: true, signal: fim.signal });
      addEventListener("pointerdown", pular, { once: true, signal: fim.signal });
    }

    // ---------- Ao sair do hero: as linhas do nome se abrem para os lados, a foto sobe ----------
    const sai = { trigger: hero, start: "top top", end: "bottom top", scrub: 0.6 };
    gsap.to(".nome .linha:nth-child(2) .ln", { xPercent: -14, scrollTrigger: sai });
    gsap.to(".nome .linha:last-child .ln", { xPercent: 10, scrollTrigger: sai });
    gsap.to(".retrato", { yPercent: -18, scrollTrigger: sai });
    gsap.to(".hero-texto", { yPercent: -30, opacity: 0.2, scrollTrigger: sai });

    // ---------- Barra de progresso e cabeçalho que some ao descer ----------
    gsap.to(".progresso", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
    const topo = $(".topo");
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (s) =>
        topo.classList.toggle("esconde", s.direction === 1 && s.scroll() > innerHeight * 0.6 && !topo.contains(document.activeElement)),
    });

    // ---------- Faixas: andam com a rolagem e entortam com a velocidade ----------
    const faixaTrigger = { trigger: ".faixas", start: "top bottom", end: "bottom top", scrub: 0.4 };
    gsap.fromTo(".faixa-red .faixa-trilho", { xPercent: 0 }, { xPercent: -32, ease: "none", scrollTrigger: faixaTrigger });
    gsap.fromTo(".faixa-preta .faixa-trilho", { xPercent: -32 }, { xPercent: 0, ease: "none", scrollTrigger: faixaTrigger });
    const entorta = gsap.quickSetter($$(".faixa-trilho, .l-t"), "skewX", "deg");
    const prox = { s: 0 };
    const lim = gsap.utils.clamp(-14, 14);
    ScrollTrigger.create({
      onUpdate: (self) => {
        const s = lim(self.getVelocity() / -260);
        if (Math.abs(s) > Math.abs(prox.s)) {
          prox.s = s;
          gsap.to(prox, { s: 0, duration: 0.9, ease: "power3", overwrite: true, onUpdate: () => entorta(prox.s) });
        }
      },
    });

    // ---------- Manifesto: cada palavra acende conforme a rolagem ----------
    SplitText.create(".manifesto-texto", {
      type: "words",
      aria: "none",
      autoSplit: true,
      // Apagada, cada palavra ainda passa de 3:1 (texto grande): 0,4 no claro e 0,7 no vermelho.
      onSplit: (self) =>
        gsap.fromTo(self.words, { opacity: (_: number, el: Element) => (el.closest(".destaque") ? 0.7 : 0.4) }, {
          opacity: 1, ease: "none", stagger: 0.05,
          scrollTrigger: { trigger: ".manifesto-texto", start: "top 82%", end: "bottom 45%", scrub: true },
        }),
    });

    // ---------- Títulos: linhas sobem por trás de uma máscara ----------
    $$(".titulo").forEach((el) => {
      SplitText.create(el, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 110, duration: 1.2, ease: EASE, stagger: 0.12,
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          }),
      });
    });

    // ---------- Projetos: no desktop, cena presa e os 3 casos passam na horizontal ----------
    const casos = $(".casos");
    const trilho = $(".casos-trilho");
    const cartoes = $$(".caso");
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      html.classList.add("horizontal");
      const dist = () => trilho.scrollWidth - innerWidth;
      const tw = gsap.to(trilho, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: { trigger: casos, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 },
      });
      gsap.to(".casos-barra i", { scaleX: 1, ease: "none", scrollTrigger: { trigger: casos, start: "top top", end: () => `+=${dist()}`, scrub: true, invalidateOnRefresh: true } });

      cartoes.forEach((c) => {
        const ct = { trigger: c, containerAnimation: tw, scrub: true };
        gsap.fromTo($(".caso-num", c), { xPercent: 35 }, { xPercent: -35, ease: "none", scrollTrigger: { ...ct, start: "left right", end: "right left" } });
        gsap.fromTo($(".caso-texto", c).children, { x: 140, opacity: 0 }, { x: 0, opacity: 1, ease: "power2.out", stagger: 0.08, scrollTrigger: { ...ct, start: "left 95%", end: "left 35%" } });
        gsap.fromTo($(".palco", c), { xPercent: 30, rotation: 5, scale: 0.86 }, { xPercent: 0, rotation: 0, scale: 1, ease: "power2.out", scrollTrigger: { ...ct, start: "left 100%", end: "left 20%" } });
      });

      // Teclado: se o foco cair num caso fora da tela, a rolagem leva até ele
      const st = tw.scrollTrigger!;
      const noFoco = (e: FocusEvent) => {
        const c = (e.target as Element).closest<HTMLElement>(".caso");
        casos.scrollLeft = 0;
        if (!c) return;
        const p = gsap.utils.clamp(0, 1, c.offsetLeft / dist());
        const y = st.start + p * (st.end - st.start);
        if (lenis) lenis.scrollTo(y, { immediate: true });
        else scrollTo(0, y);
      };
      casos.addEventListener("focusin", noFoco);
      return () => {
        html.classList.remove("horizontal");
        casos.removeEventListener("focusin", noFoco);
      };
    });
    // Celular e tablet: cada caso é mais alto que a tela, então nada fica preso. A rolagem é vertical,
    // mas tudo chega pelas laterais acompanhando o dedo: o número atravessa, o texto vem da esquerda,
    // a demo vem da direita girando, e um contador fixo mostra em qual dos 3 casos você está.
    mm.add("(max-width: 1023.98px)", () => {
      const conta = $(".casos-conta");
      const total = String(cartoes.length).padStart(2, "0");
      gsap.fromTo(".casos-barra i", { scaleX: 0 }, {
        scaleX: 1, ease: "none",
        scrollTrigger: { trigger: trilho, start: "top 55%", end: "bottom 55%", scrub: true },
      });
      gsap.from(".casos-barra", { y: -16, opacity: 0, duration: 0.6, ease: EASE, scrollTrigger: { trigger: casos, start: "top 70%", once: true } });
      cartoes.forEach((c, i) => {
        ScrollTrigger.create({
          trigger: c, start: "top 55%", end: "bottom 55%",
          onToggle: (s) => { if (s.isActive) conta.textContent = `${String(i + 1).padStart(2, "0")} / ${total}`; },
        });
        gsap.fromTo($(".caso-num", c), { xPercent: 60 }, {
          xPercent: -90, ease: "none",
          scrollTrigger: { trigger: c, start: "top bottom", end: "bottom top", scrub: true },
        });
        gsap.fromTo($(".caso-texto", c).children, { x: -90, opacity: 0 }, {
          x: 0, opacity: 1, ease: "power2.out", stagger: 0.1,
          scrollTrigger: { trigger: c, start: "top 92%", end: "top 40%", scrub: 0.5 },
        });
        const palco = $(".palco", c);
        gsap.fromTo(palco, { xPercent: 65, rotation: 8, scale: 0.84 }, {
          xPercent: 0, rotation: 0, scale: 1, ease: "power2.out",
          scrollTrigger: { trigger: palco, start: "top bottom", end: "top 45%", scrub: 0.5 },
        });
      });
    });

    // Outros projetos no celular: a imagem de cada linha abre de lado e o zoom assenta
    mm.add("(max-width: 900px)", () => {
      $$(".l-img").forEach((el, i) => {
        gsap.timeline({ scrollTrigger: { trigger: el, start: "top 95%", end: "top 55%", scrub: 0.5 } })
          .fromTo(el, { clipPath: i % 2 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.inOut" })
          .fromTo($("img", el), { scale: 1.3 }, { scale: 1, ease: "power2.out" }, 0);
      });
    });

    // ---------- Demos dos estudos de caso (rodam uma vez ao aparecer; botão "repetir") ----------
    const demos: Record<string, (el: HTMLElement) => gsap.core.Timeline> = {
      lcp(el) {
        // O portal de verdade aparece sob esqueletos que somem enquanto o LCP cai; o banner é o elemento de LCP.
        const num = $(".lcp-num", el), barra = $(".lcp-barra", el), esqs = $$(".esq", el), alvo = $(".lcp-alvo", el);
        const ordem = [esqs[0], esqs[1], esqs[3], esqs[2]];
        const o = { v: 9 };
        const ini = () => {
          o.v = 9;
          num.textContent = `9${sep}0 s`;
          num.classList.remove("ok");
          barra.classList.remove("ok");
          gsap.set(barra, { scaleX: 1 });
          gsap.set(esqs, { opacity: 1 });
          gsap.set(alvo, { opacity: 0 });
          gsap.fromTo(esqs, { backgroundPosition: "100% 0" }, { backgroundPosition: "-50% 0", duration: 1.1, ease: "none", repeat: 2 });
        };
        return gsap
          .timeline({ paused: true, onStart: ini })
          .to(o, { v: 2, duration: 2.6, ease: "power3.inOut", onUpdate: () => { num.textContent = `${o.v.toFixed(1).replace(".", sep)} s`; } }, 0.1)
          .to(barra, { scaleX: 0.22, duration: 2.6, ease: "power3.inOut" }, 0.1)
          .to(ordem, { opacity: 0, duration: 0.45, ease: "power2.out", stagger: 0.45 }, 0.6)
          .add(() => { num.textContent = "< 2 s"; num.classList.add("ok"); barra.classList.add("ok"); })
          .fromTo(num, { scale: 1.25 }, { scale: 1, duration: 0.7, ease: "back.out(3)" }, "<")
          .fromTo(alvo, { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1, duration: 0.5, ease: EASE }, "<");
      },
      questao(el) {
        const linhas = $$(".q-enunciado i", el), alts = $$(".q-alts li", el), aviso = $(".q-aviso", el), cartao = $(".q-cartao", el);
        const marcada = $(".q-marcada", el), certa = $(".q-certa", el);
        const ini = () => {
          alts.forEach((a) => a.classList.remove("on", "errada", "certa"));
          gsap.set(cartao, { y: 30, rotation: -2, opacity: 0 });
          gsap.set(linhas, { scaleX: 0, transformOrigin: "left" });
          gsap.set(alts, { opacity: 0, x: -14 });
          gsap.set(aviso, { opacity: 0, y: 18 });
        };
        return gsap
          .timeline({ paused: true, onStart: ini })
          .to(cartao, { y: 0, rotation: 0, opacity: 1, duration: 0.8, ease: EASE }, 0)
          .to(linhas, { scaleX: 1, duration: 0.7, ease: EASE, stagger: 0.09 }, 0.2)
          .to(alts, { opacity: 1, x: 0, duration: 0.6, ease: EASE, stagger: 0.07 }, 0.4)
          .add(() => marcada.classList.add("on"), 1.3)
          .fromTo(marcada, { scale: 1 }, { scale: 0.97, duration: 0.12, yoyo: true, repeat: 1 }, 1.3)
          .add(() => { marcada.classList.remove("on"); marcada.classList.add("errada"); certa.classList.add("certa"); }, 2)
          .fromTo(marcada, { x: 0 }, { x: 5, duration: 0.07, yoyo: true, repeat: 5, ease: "none" }, 2)
          .to(aviso, { opacity: 1, y: 0, duration: 0.8, ease: EASE }, 2.6);
      },
      ally(el) {
        // Auditoria real do portfólio antigo: varredura, 90 elementos, razão de contraste, diff do Gemini, conserto.
        const alvos = $$(".alvo-c", el), remendos = $$(".remendo", el), painel = $(".a-painel", el), num = $(".a-num", el);
        const ruim = $(".a-ruim", el), bom = $(".a-bom", el), linhas = $$(".a-diff span", el), varre = $(".varredura", el);
        const o = { v: 0 };
        const ini = () => {
          alvos.forEach((a) => a.classList.remove("marcado", "ok"));
          gsap.set(remendos, { opacity: 0 });
          gsap.set(painel, { opacity: 0, y: 24 });
          gsap.set([ruim, bom], { opacity: 0, scale: 0.7 });
          gsap.set(linhas, { opacity: 0, x: -10 });
          gsap.set(varre, { yPercent: -100, opacity: 1 });
          o.v = 0;
          num.textContent = "0";
        };
        return gsap
          .timeline({ paused: true, onStart: ini })
          .to(varre, { yPercent: 0, duration: 1.1, ease: "power2.inOut" }, 0.1)
          .to(varre, { opacity: 0, duration: 0.3 }, 1.2)
          .add(() => alvos.forEach((a, i) => depois(() => a.classList.add("marcado"), i * 110)), 0.75)
          .to(painel, { opacity: 1, y: 0, duration: 0.6, ease: EASE }, 1.05)
          .to(o, { v: 90, duration: 1, ease: "power3.out", onUpdate: () => { num.textContent = String(Math.round(o.v)); } }, 1.1)
          .to(ruim, { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(2.5)" }, 1.5)
          .to(linhas[0], { opacity: 1, x: 0, duration: 0.45, ease: EASE }, 2)
          .to(linhas[1], { opacity: 1, x: 0, duration: 0.45, ease: EASE }, 2.35)
          .to(remendos, { opacity: 1, duration: 0.5, stagger: 0.12, ease: "power2.out" }, 2.9)
          .add(() => alvos.forEach((a) => { a.classList.remove("marcado"); a.classList.add("ok"); }), 2.9)
          .to(ruim, { opacity: 0, scale: 0.85, duration: 0.25 }, 2.9)
          .to(bom, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2.5)" }, 3);
      },
    };

    // IntersectionObserver enxerga a posição real (inclusive dentro do trilho horizontal transformado)
    const quandoVisivel = (el: Element, fn: () => void, limiar = 0.55) => {
      const io = new IntersectionObserver(
        (ents) => ents.forEach((en) => { if (en.isIntersecting) { io.disconnect(); fn(); } }),
        { threshold: limiar },
      );
      io.observe(el);
      observadores.push(io);
    };
    $$("[data-demo]").forEach((el) => {
      const t = demos[el.dataset.demo!](el);
      quandoVisivel(el, () => t.restart());
      $(".repetir", el).addEventListener("click", () => t.restart(), on);
    });
    $$("[data-conta]").forEach((dd) => {
      const total = Number(dd.dataset.conta), o = { v: 0 };
      quandoVisivel(dd, () => gsap.fromTo(o, { v: 0 }, { v: total, duration: 1.8, ease: "power3.out", onUpdate: () => { dd.textContent = fmt.format(Math.round(o.v)); } }), 0.9);
    });

    // ---------- Outros projetos: a imagem do projeto segue o cursor e inclina com o movimento ----------
    const previa = $(".previa");
    if (fino) {
      const imgs = $$("img", previa), lista = $(".lista");
      const xTo = gsap.quickTo(previa, "x", { duration: 0.7, ease: "power3" });
      const yTo = gsap.quickTo(previa, "y", { duration: 0.7, ease: "power3" });
      const rTo = gsap.quickTo(previa, "rotation", { duration: 0.8, ease: "power3" });
      let ultimoX = 0;
      lista.addEventListener("pointermove", (e) => {
        xTo(e.clientX + 28);
        yTo(e.clientY - previa.offsetHeight / 2);
        rTo(gsap.utils.clamp(-12, 12, (e.clientX - ultimoX) * 0.8));
        ultimoX = e.clientX;
      }, on);
      $$("li", lista).forEach((li) =>
        li.addEventListener("pointerenter", () => {
          imgs.forEach((img, i) => img.classList.toggle("on", i === Number(li.dataset.img)));
          gsap.to(previa, { opacity: 1, scale: 1, duration: 0.5, ease: EASE, overwrite: "auto" });
        }, on),
      );
      lista.addEventListener("pointerleave", () => gsap.to(previa, { opacity: 0, scale: 0.6, duration: 0.4, ease: "power3.in", overwrite: "auto" }), on);
    }

    // ---------- Entrada dos blocos ao rolar: em lote ----------
    ScrollTrigger.batch($$("[data-reveal]"), {
      start: "top 88%",
      once: true,
      onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: EASE, stagger: 0.08 }),
    });
    gsap.from(".outros .lista li", { y: 50, opacity: 0, duration: 1, ease: EASE, stagger: 0.1, scrollTrigger: { trigger: ".outros", start: "top 80%", once: true } });
    gsap.from(".stack .tags li", { y: 20, opacity: 0, duration: 0.6, ease: EASE, stagger: 0.03, scrollTrigger: { trigger: ".stack", start: "top 85%", once: true } });

    // Sobre: a palavra vazada atrás anda devagar
    gsap.fromTo(".sobre-fantasma", { xPercent: 10 }, { xPercent: -18, ease: "none", scrollTrigger: { trigger: ".sobre", start: "top bottom", end: "bottom top", scrub: true } });

    // ---------- Contato: o bloco vermelho abre de um cartão para a tela toda ----------
    gsap.fromTo(".contato-dentro",
      { clipPath: "inset(10% 6% 0% 6% round 28px)" },
      { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: ".contato", start: "top bottom", end: "top 20%", scrub: true } });
    gsap.from(".contato-dentro > :not(.titulo)", { y: 40, opacity: 0, duration: 1, ease: EASE, stagger: 0.1, scrollTrigger: { trigger: ".contato", start: "top 55%", once: true } });

    // ---------- Rodapé: o sobrenome gigante sobe letra por letra ----------
    gsap.from(rodape, {
      yPercent: 100, ease: "power3.out", stagger: 0.04,
      scrollTrigger: { trigger: ".rodape", start: "top bottom", end: "bottom bottom", scrub: 0.6 },
    });

    // ---------- Cursor: ponto que segue com atraso e vira rótulo em links marcados ----------
    if (fino) {
      const cur = $(".cursor"), rot = $(".cursor-rotulo");
      const cx = gsap.quickTo(cur, "x", { duration: 0.35, ease: "power3" });
      const cy = gsap.quickTo(cur, "y", { duration: 0.35, ease: "power3" });
      addEventListener("pointermove", (e) => { cx(e.clientX); cy(e.clientY); }, { passive: true, signal: fim.signal });
      document.addEventListener("pointerover", (e) => {
        const alvo = e.target as Element;
        const t = alvo.closest<HTMLElement>("[data-cursor]");
        cur.classList.toggle("grande", !!t);
        if (t) rot.textContent = t.dataset.cursor ?? "";
        cur.classList.toggle("some", !!alvo.closest(".lista li") && !t);
      }, on);
      document.addEventListener("pointerleave", () => cur.classList.add("some"), on);
      document.addEventListener("pointerenter", () => cur.classList.remove("some"), on);

      // Botões magnéticos
      $$(".magnetico").forEach((el) => {
        const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
        el.addEventListener("pointermove", (e) => {
          const r = el.getBoundingClientRect();
          xTo((e.clientX - (r.left + r.width / 2)) * 0.3);
          yTo((e.clientY - (r.top + r.height / 2)) * 0.4);
        }, on);
        el.addEventListener("pointerleave", () => { xTo(0); yTo(0); }, on);
      });
    }

    return () => timers.forEach(clearTimeout);
  }, raiz);

  // Ajusta o nome antes de cada recálculo (resize, fontes carregadas)
  ScrollTrigger.addEventListener("refreshInit", ajustar);
  const recalcular = () => { ScrollTrigger.refresh(); medir(); };
  document.fonts?.ready.then(() => { if (!fim.signal.aborted) recalcular(); });
  addEventListener("load", recalcular, on);
  medir();

  return () => {
    fim.abort();
    observadores.forEach((io) => io.disconnect());
    ScrollTrigger.removeEventListener("refreshInit", ajustar);
    ctx.revert();
    gsap.ticker.remove(tick);
    lenis?.destroy();
  };
}
