"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef, type ReactNode } from "react";
import { CONTACT } from "@/data/nav";
import { projects } from "@/data/projects";
import { useLanguage, type Lang } from "@/i18n/LanguageContext";
import { translations, type Dictionary } from "@/i18n/translations";

/** `*x*` vira destaque vermelho, `**x**` vira <strong>. */
function rico(texto: string): ReactNode {
  return texto.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).map((parte, i) => {
    if (parte.startsWith("**")) return <strong key={i}>{parte.slice(2, -2)}</strong>;
    if (parte.startsWith("*")) return <span key={i} className="destaque">{parte.slice(1, -1)}</span>;
    return <Fragment key={i}>{parte}</Fragment>;
  });
}

const projeto = (titulo: string) => projects.find((p) => p.title === titulo)!;
const STACK = ["React", "Next.js", "TypeScript", "Tailwind", "Node.js", "Fastify", "PostgreSQL", "Prisma", "Gemini API", "pg-boss", "C# / .NET", "Playwright", "Vitest", "axe-core", "Docker", "GitHub Actions"];
const CERTEON = [20319, 621, 32, 397];
const OUTROS = ["Flowboard", "Slotly", "Viaja + Com Chris"];

// Depois de trocar o idioma a página remonta; o foco volta para o botão clicado.
let focarIdioma: Lang | null = null;

export function Site() {
  const { lang } = useLanguage();
  // A chave remonta a página inteira ao trocar de idioma: o GSAP (SplitText, pin) mexe no DOM,
  // e remontar é mais seguro do que deixar o React reconciliar texto que já foi dividido.
  return <Pagina key={lang} lang={lang} t={translations[lang]} />;
}

function Pagina({ lang, t }: { lang: Lang; t: Dictionary }) {
  const { setLang } = useLanguage();
  const raiz = useRef<HTMLDivElement>(null);
  const fmt = new Intl.NumberFormat(lang === "pt" ? "pt-BR" : "en-US");
  const casos = ["PUC Minas Poços", "Certeon", "Ally-AI"].map(projeto);
  const whatsapp = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(t.contato.whatsappMsg)}`;

  useEffect(() => {
    if (focarIdioma) {
      document.querySelector<HTMLButtonElement>(`[data-idioma="${focarIdioma}"]`)?.focus();
      focarIdioma = null;
    }
    let parar: (() => void) | undefined;
    let vivo = true;
    // GSAP e Lenis só chegam depois da hidratação, fora do caminho crítico.
    import("@/lib/motion").then(({ iniciar }) => {
      if (vivo && raiz.current) parar = iniciar(raiz.current);
    });
    return () => {
      vivo = false;
      parar?.();
    };
  }, []);

  const trocar = (novo: Lang) => {
    if (novo === lang) return;
    focarIdioma = novo;
    document.documentElement.classList.add("remonta");
    setLang(novo);
  };

  return (
    <div ref={raiz} data-lang={lang} data-sep={t.projetos.lcp.sep}>
      <a className="skip" href="#conteudo">{t.skip}</a>

      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <symbol id="logo" viewBox="40 42 556 538">
          <path fill="var(--logo-v)" d="M48 50h134l131 393 79-247h144L394 572H232z" />
          <polygon fill="var(--logo-f4)" points="408,178 552,178 546,195 402,195" />
          <polygon fill="var(--logo-f3)" points="423,162 567,162 562,177 418,177" />
          <polygon fill="var(--logo-f2)" points="438,147 582,147 577,161 433,161" />
          <polygon fill="var(--logo-f1)" points="455,132 589,132 584,146 450,146" />
        </symbol>
      </svg>

      {/* Abertura: só aparece com JS; clique ou tecla pula */}
      <div className="abertura" aria-hidden="true">
        <div className="ab-camada ab-red"><i /><i /><i /><i /><i /></div>
        <div className="ab-camada ab-preto"><i /><i /><i /><i /><i /></div>
        <div className="ab-meio">
          <svg className="ab-logo" viewBox="40 42 556 538">
            <path className="ab-v" pathLength={1} d="M48 50h134l131 393 79-247h144L394 572H232z" />
            <polygon className="ab-f" points="408,178 552,178 546,195 402,195" />
            <polygon className="ab-f" points="423,162 567,162 562,177 418,177" />
            <polygon className="ab-f" points="438,147 582,147 577,161 433,161" />
            <polygon className="ab-f" points="455,132 589,132 584,146 450,146" />
          </svg>
          <p className="ab-nome"><span>Vinicius Machioni</span></p>
        </div>
      </div>

      <div className="progresso" aria-hidden="true" />
      <div className="cursor" aria-hidden="true"><span className="cursor-rotulo" /></div>
      <a className="lateral" href={`mailto:${CONTACT.email}`} aria-hidden="true" tabIndex={-1}>{CONTACT.email}</a>

      <header className="topo">
        <a className="marca" href="#inicio" aria-label={t.nav.marca}>
          <svg className="marca-v" aria-hidden="true"><use href="#logo" /></svg>
          <span className="marca-nome">Vinicius Machioni</span>
        </a>
        <nav aria-label={t.nav.rotulo}>
          <ul>
            {t.nav.links.map((l, i) => (
              <li key={l.href}>
                <a href={l.href}><span data-n={`0${i + 1}`}>{l.label}</span></a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="topo-acoes">
          <div className="idioma" role="group" aria-label={t.idioma}>
            {(["pt", "en"] as const).map((l) => (
              <button key={l} type="button" data-idioma={l} aria-pressed={lang === l} onClick={() => trocar(l)} lang={l === "pt" ? "pt-BR" : "en"}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <a className="botao botao-pequeno magnetico" href={t.cvPath} download>
            {t.nav.cv} <span aria-hidden="true">↓</span><span className="sr">{t.nav.cvSr}</span>
          </a>
        </div>
      </header>

      <main id="conteudo">
        {/* HERO */}
        <section className="hero" id="inicio" aria-labelledby="nome">
          <div className="grade" aria-hidden="true">
            {Array.from({ length: 12 }, (_, i) => <span key={i} />)}
          </div>

          <div className="hero-topo">
            <p className="olho bloco" data-medida="eyebrow">{t.hero.olho}</p>
            <p className="status bloco" data-medida="status"><i aria-hidden="true" />{t.hero.status}</p>
          </div>

          <h1 id="nome" className="nome bloco" data-medida="h1">
            <span className="sr">Vinicius Machioni</span>
            <span className="linha" aria-hidden="true"><span className="ln">Vinicius</span></span>
            <span className="linha" aria-hidden="true"><span className="ln">Machioni</span></span>
          </h1>

          <div className="hero-pe">
            <div className="hero-texto">
              <p className="intro bloco" data-medida="p">{rico(t.hero.intro)}</p>
              <div className="ctas bloco" data-medida="actions">
                <a className="botao magnetico" href="#projetos" data-cursor={t.cursor.ver}>{t.hero.verProjetos}</a>
                <a className="botao botao-linha magnetico" href={t.cvPath} download>
                  {t.hero.baixarCv} <span className="sr">{t.hero.cvSr}</span><span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
            <figure className="retrato bloco" data-medida="img 4:5">
              <span className="mira mira-a" aria-hidden="true" /><span className="mira mira-b" aria-hidden="true" />
              <span className="mira mira-c" aria-hidden="true" /><span className="mira mira-d" aria-hidden="true" />
              <div className="retrato-janela">
                <Image src="/vinicius-machioni.jpg" width={640} height={800} alt={t.hero.fotoAlt} sizes="(max-width: 900px) 60vw, 260px" priority fetchPriority="high" />
                {/* Cortina por cima (não clip-path): a foto é pintada logo e conta como LCP. */}
                <span className="retrato-cortina" aria-hidden="true" />
              </div>
            </figure>
            <p className="rolar" aria-hidden="true"><span>{t.hero.rolar}</span><i /></p>
          </div>
        </section>

        {/* FAIXAS: andam com a rolagem (nada se mexe sozinho) */}
        <div className="faixas" aria-hidden="true">
          {t.faixas.map((itens, f) => (
            <div key={f} className={`faixa ${f === 0 ? "faixa-red" : "faixa-preta"}`}>
              <div className="faixa-trilho">
                {[...itens, ...itens].map((item, i) => (
                  <Fragment key={i}><span>{item}</span><b>✦</b></Fragment>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* MANIFESTO: acende palavra por palavra com a rolagem */}
        <section className="manifesto" aria-label={t.manifesto.anot}>
          <p className="anot" aria-hidden="true">{t.manifesto.anot}</p>
          <p className="sr">{t.manifesto.texto.replace(/\*/g, "")}</p>
          <p className="manifesto-texto" aria-hidden="true">{rico(t.manifesto.texto)}</p>
        </section>

        {/* PROJETOS: no desktop, os 3 casos passam na horizontal com a rolagem */}
        <section className="projetos" id="projetos" aria-labelledby="projetos-titulo">
          <header className="secao-cab">
            <p className="anot" aria-hidden="true">{t.projetos.anot}</p>
            <h2 id="projetos-titulo" className="titulo">{t.projetos.titulo}</h2>
            <p className="anot casos-dica" aria-hidden="true">{t.projetos.dica}</p>
          </header>

          <div className="casos">
            <div className="casos-barra" aria-hidden="true"><span className="casos-trilha"><i /></span><b className="casos-conta">01 / 0{casos.length}</b></div>
            <div className="casos-trilho">
              {casos.map((p, i) => {
                const c = t.projetos.casos[i];
                const url = p.liveUrl ?? p.codeUrl;
                return (
                  <article key={p.title} className="caso" aria-labelledby={`c${i + 1}`}>
                    <span className="caso-num" aria-hidden="true">0{i + 1}</span>
                    <div className="caso-texto">
                      <p className="caso-n">{c.n}</p>
                      <h3 id={`c${i + 1}`}>{c.titulo}</h3>
                      <p>{rico(c.texto)}</p>
                      {i === 1 ? (
                        <dl className="numeros">
                          {CERTEON.map((v, k) => (
                            <div key={k}><dt>{t.projetos.certeon.numeros[k]}</dt><dd data-conta={v}>{fmt.format(v)}</dd></div>
                          ))}
                        </dl>
                      ) : (
                        <ul className="tags" aria-label={t.projetos.tecnologias}>
                          {p.tags.map((tag) => <li key={tag}>{rotuloTag(tag)}</li>)}
                        </ul>
                      )}
                      <a className="link" href={url} target="_blank" rel="noopener" data-cursor={p.liveUrl ? t.cursor.abrir : t.cursor.codigo}>
                        {c.link}<span className="sr">{c.linkSr}</span> <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                    <figure className={`palco demo-${["lcp", "questao", "ally"][i]}`} data-demo={["lcp", "questao", "ally"][i]}>
                      <figcaption className="sr">{c.figcaption}</figcaption>
                      <button className="repetir" type="button">{t.projetos.repetir}<span className="sr">{t.projetos.repetirSr}</span></button>
                      <div className="demo-corpo" aria-hidden="true">
                        {i === 0 && <DemoLcp t={t} />}
                        {i === 1 && <DemoQuestao t={t} />}
                        {i === 2 && <DemoAlly t={t} />}
                      </div>
                    </figure>
                  </article>
                );
              })}
            </div>
          </div>

          {/* OUTROS: a imagem do projeto segue o cursor */}
          <div className="outros">
            <p className="anot" aria-hidden="true">{t.projetos.outrosAnot}</p>
            <ul className="lista">
              {OUTROS.map(projeto).map((p, i) => {
                const o = t.projetos.outros[i];
                return (
                  <li key={p.title} data-img={i}>
                    <span className="l-n">0{i + 4}</span>
                    <span className="l-t">{p.title}</span>
                    <span className="l-d">{o.d}</span>
                    {/* No celular não há cursor para a prévia seguir: a imagem entra na própria linha */}
                    <span className="l-img" aria-hidden="true">
                      <Image src={p.image} alt="" width={1280} height={800} sizes="(max-width: 900px) 80vw, 1px" />
                    </span>
                    <a className="link" href={p.liveUrl ?? p.codeUrl} target="_blank" rel="noopener" data-cursor={p.liveUrl ? t.cursor.abrir : t.cursor.codigo}>
                      {o.link}<span className="sr">{o.sr}</span> <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="previa" aria-hidden="true">
              {OUTROS.map(projeto).map((p) => (
                <Image key={p.title} src={p.image} alt="" width={1280} height={800} sizes="352px" />
              ))}
            </div>
          </div>
        </section>

        {/* SOBRE */}
        <section className="secao sobre" id="sobre" aria-labelledby="sobre-titulo">
          <p className="sobre-fantasma" aria-hidden="true">{t.sobre.fantasma}</p>
          <header className="secao-cab">
            <p className="anot" aria-hidden="true">{t.sobre.anot}</p>
            <h2 id="sobre-titulo" className="titulo">{rico(t.sobre.titulo)}</h2>
          </header>
          <div className="sobre-grade">
            <div className="sobre-texto" data-reveal="">
              {t.sobre.paragrafos.map((p) => <p key={p}>{p}</p>)}
            </div>
            <dl className="ficha">
              {t.sobre.ficha.map((f) => (
                <div key={f.dt} data-reveal=""><dt className={f.ok ? "ok" : undefined}>{f.dt}</dt><dd>{f.dd}</dd></div>
              ))}
            </dl>
          </div>
          <div className="stack">
            <p className="anot" aria-hidden="true">{t.sobre.stackAnot}</p>
            <ul className="tags tags-grande" aria-label={t.sobre.stackRotulo}>
              {STACK.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        </section>

        {/* CONTATO */}
        <section className="contato" id="contato" aria-labelledby="contato-titulo">
          <div className="contato-dentro">
            <p className="anot" aria-hidden="true">{t.contato.anot}</p>
            <h2 id="contato-titulo" className="titulo">{rico(t.contato.titulo)}</h2>
            <a className="email" href={`mailto:${CONTACT.email}`} data-cursor={t.cursor.escrever}>{CONTACT.email}</a>
            <ul className="contato-links">
              <li><a className="botao botao-claro magnetico" href={whatsapp} target="_blank" rel="noopener">WhatsApp<span className="sr">{t.contato.novaAba}</span></a></li>
              <li><a className="botao botao-claro-linha magnetico" href={CONTACT.linkedin} target="_blank" rel="noopener">LinkedIn<span className="sr">{t.contato.novaAba}</span></a></li>
              <li><a className="botao botao-claro-linha magnetico" href={CONTACT.github} target="_blank" rel="noopener">GitHub<span className="sr">{t.contato.novaAba}</span></a></li>
              <li><a className="botao botao-claro-linha magnetico" href={t.cvPath} download>{t.contato.cv} <span className="sr">{t.contato.cvSr}</span><span aria-hidden="true">↓</span></a></li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="rodape">
        <div className="rodape-linha">
          <svg className="marca-v" aria-hidden="true"><use href="#logo" /></svg>
          <p>© {new Date().getFullYear()} Vinicius Machioni</p>
          <p className="anot">{t.rodape.anot}</p>
          <a className="link" href="#inicio">{t.rodape.topo} <span aria-hidden="true">↑</span></a>
        </div>
        <p className="rodape-nome" aria-hidden="true"><span className="ln">Machioni</span></p>
      </footer>
    </div>
  );
}

/** As tags vêm do projects.ts em caixa alta; aqui viram a grafia normal. */
function rotuloTag(tag: string) {
  const mapa: Record<string, string> = {
    REACT: "React", TYPESCRIPT: "TypeScript", TAILWIND: "Tailwind", "GITLAB CI/CD": "GitLab CI/CD",
    "NEXT.JS": "Next.js", "NODE.JS": "Node.js", PUPPETEER: "Puppeteer", "GEMINI API": "Gemini API",
  };
  return mapa[tag] ?? tag;
}

function DemoLcp({ t }: { t: Dictionary }) {
  return (
    <>
      <div className="navegador">
        <div className="nav-mock"><i /><i /><i /><b>pucpcaldas.br</b></div>
        <div className="tela-site">
          <Image src="/demos/puc-site.jpg" alt="" width={1600} height={1000} sizes="(max-width: 1023px) 92vw, 50vw" />
          <span className="esq" style={{ top: 0, height: "7.5%" }} />
          <span className="esq" style={{ top: "7.5%", height: "16%" }} />
          <span className="esq esq-lcp" style={{ top: "23.5%", height: "47.8%" }} />
          <span className="esq" style={{ top: "71.3%", height: "28.7%" }} />
          <span className="lcp-alvo" style={{ top: "23.5%", height: "47.8%" }}><b>{t.projetos.lcp.alvo}</b></span>
        </div>
      </div>
      <div className="lcp-medidor">
        <span className="anot">LCP</span>
        <output className="lcp-num ok">&lt; 2 s</output>
        <div className="lcp-trilho">
          <div className="lcp-barra ok" style={{ transform: "scaleX(.22)" }} />
          <span className="lcp-meta">{t.projetos.lcp.meta}</span>
        </div>
      </div>
    </>
  );
}

function DemoQuestao({ t }: { t: Dictionary }) {
  const q = t.projetos.certeon;
  return (
    <div className="q-cartao">
      <p className="q-meta"><span>{q.questao}</span><span>{q.prova}</span></p>
      <div className="q-enunciado"><i /><i /><i style={{ width: "62%" }} /></div>
      <ol className="q-alts">
        <li data-l="A"><i style={{ width: "70%" }} /></li>
        <li data-l="B" className="q-certa certa"><i style={{ width: "84%" }} /></li>
        <li data-l="C" className="q-marcada errada"><i style={{ width: "58%" }} /></li>
        <li data-l="D"><i style={{ width: "76%" }} /></li>
      </ol>
      <p className="q-aviso"><b>{q.aviso}</b><span>{q.avisoTexto}</span></p>
    </div>
  );
}

/** Auditoria real do portfólio antigo (referencias/auditoria-ally-ai-machioni-2026-11-30.json). */
function DemoAlly({ t }: { t: Dictionary }) {
  const a = t.projetos.ally;
  const sep = t.projetos.lcp.sep;
  const alvos = [
    { left: "74.99%", top: "3.25%", width: "4.42%", height: "3.5%", r: "4px", fs: ".94cqw", fw: 700, txt: "PT-BR" },
    { left: "85.17%", top: "2.5%", width: "8.58%", height: "5%", r: "6px", fs: "1.09cqw", fw: 500, txt: "Currículo" },
    { left: "6.25%", top: "74.97%", width: "15.47%", height: "7.25%", r: "8px", fs: "1.25cqw", fw: 700, txt: "↓  Download CV" },
  ];
  return (
    <div className="navegador">
      <div className="nav-mock"><i /><i /><i /><b>{a.aba}</b></div>
      <div className="tela-site tela-ally">
        <Image src="/demos/portfolio-antigo.jpg" alt="" width={1600} height={1000} sizes="(max-width: 1023px) 92vw, 50vw" />
        <span className="varredura" />
        {alvos.map((v) => (
          <span key={v.txt} className="alvo-c" style={{ left: v.left, top: v.top, width: v.width, height: v.height, ["--r" as string]: v.r }}>
            <i className="remendo" style={{ fontSize: v.fs, fontWeight: v.fw }}>{v.txt}</i>
          </span>
        ))}
        <div className="a-painel">
          <p className="a-cont"><b className="a-num">90</b> {a.elementos}<span>color-contrast · serious</span></p>
          <p className="a-selo">
            <b className="a-ruim">#fff / #8b5cf6 · 4{sep}23:1</b>
            <b className="a-bom">#fff / #0056b3 · 7{sep}0:1 · AA</b>
          </p>
          <pre className="a-diff"><code><span className="d-menos">- background: #8b5cf6;</span><span className="d-mais">+ background: #0056b3;</span></code></pre>
          <p className="a-fonte">{a.fonte}</p>
        </div>
      </div>
    </div>
  );
}
