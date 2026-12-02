"use client";

import { useEffect, useRef, useState } from "react";
import { copy, journey, profile, projects, skills, type Category, type Lang } from "@/data/site";

type Filter = "all" | Category;
const FILTERS: Filter[] = ["all", "ai", "networks", "software", "theory"];
const SECTIONS = ["about", "projects", "skills", "learning", "cv", "contact"] as const;

/** Número que sube de 0 a `to` cuando aparece en pantalla. */
function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        if (reduce) return setN(to);
        const t0 = performance.now();
        const tick = (t: number) => {
          const k = Math.min(1, (t - t0) / 900);
          setN(Math.round(to * (1 - Math.pow(1 - k, 3))));
          if (k < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{n}</span>;
}

export default function Portfolio() {
  const [lang, setLang] = useState<Lang>("es");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [wordIdx, setWordIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const c = copy[lang];

  // Idioma guardado o del navegador
  useEffect(() => {
    try {
      const s = localStorage.getItem("lang");
      if (s === "es" || s === "en") return setLang(s);
    } catch {}
    if (navigator.language?.toLowerCase().startsWith("en")) setLang("en");
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Tema guardado o del sistema
  useEffect(() => {
    const d = document.documentElement.dataset.theme;
    if (d === "light" || d === "dark") setTheme(d);
    else setTheme(window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  }, []);

  // Aparición suave de las secciones al hacer scroll
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Sección activa en el menú
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Botón "volver arriba"
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Palabra que rota en la portada
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setWordIdx((i) => i + 1), 2400);
    return () => clearInterval(id);
  }, []);

  const changeLang = (l: Lang) => {
    setLang(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };
  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  const visible = projects.filter((p) => filter === "all" || p.categories.includes(filter));
  const toolCount = skills
    .filter((g) => g.id !== "languages")
    .reduce((n, g) => n + g.items[lang].length, 0);
  const langCount = skills.find((g) => g.id === "languages")?.items[lang].length ?? 0;
  const word = c.words[wordIdx % c.words.length];
  const initials = profile.initials;

  return (
    <>
      <header className="nav">
        <div className="container nav-inner">
          <a href="#top" className="logo">
            {profile.name.split(" ")[0]}
            <span>.</span>
          </a>

          <nav className={`links ${menuOpen ? "open" : ""}`} aria-label="Principal">
            {SECTIONS.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className={active === id ? "active" : ""}
                onClick={() => setMenuOpen(false)}
              >
                {c.nav[id]}
              </a>
            ))}
          </nav>

          <div className="controls">
            <div className="seg" role="group" aria-label={c.language}>
              {(["es", "en"] as Lang[]).map((l) => (
                <button
                  key={l}
                  className={lang === l ? "on" : ""}
                  aria-pressed={lang === l}
                  onClick={() => changeLang(l)}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <button className="icon-btn" onClick={toggleTheme} aria-label={c.theme} title={c.theme}>
              {theme === "dark" ? "☀" : "☾"}
            </button>
            <button
              className="icon-btn burger"
              aria-label={c.menu}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* ───────── Portada ───────── */}
        <section className="hero container">
          <div className="hero-text">
            <p className="eyebrow">{c.hello}</p>
            <h1>{profile.name}</h1>
            <a className="alias" href={profile.links.github} target="_blank" rel="noreferrer">
              @{profile.alias}
            </a>
            <p className="role">{c.role}</p>
            <p className="passion">
              {c.passion}{" "}
              <span key={`${lang}-${wordIdx}`} className="word">
                {word}
              </span>
            </p>
            <p className="lead">{c.tagline}</p>
            <div className="actions">
              <a className="btn primary" href="#projects">
                {c.seeProjects}
              </a>
              <a className="btn" href="#contact">
                {c.contactMe}
              </a>
              {profile.cv[lang] && (
                <a className="btn" href={profile.cv[lang]} target="_blank" rel="noreferrer">
                  {c.cvDownload}
                </a>
              )}
            </div>
          </div>
          {profile.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="photo" src={profile.photo} alt={profile.name} />
          ) : (
            <div className="photo placeholder" aria-hidden="true">
              {initials}
            </div>
          )}
        </section>

        {/* ───────── Sobre mí ───────── */}
        <section id="about" className="container section reveal">
          <h2>{c.aboutTitle}</h2>
          <div className="about-grid">
            <div className="about">
              {c.about.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p className="meta">
                {c.school.split(" · ")[0]} · {profile.location}
              </p>
            </div>
            <div className="stats">
              <div className="stat">
                <strong>
                  <Counter to={projects.length} />
                </strong>
                <span>{c.stats.projects}</span>
              </div>
              <div className="stat">
                <strong>
                  <Counter to={toolCount} />
                </strong>
                <span>{c.stats.tools}</span>
              </div>
              <div className="stat">
                <strong>
                  <Counter to={langCount} />
                </strong>
                <span>{c.stats.languages}</span>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── Proyectos ───────── */}
        <section id="projects" className="container section reveal">
          <h2>{c.projectsTitle}</h2>
          <p className="intro">{c.projectsIntro}</p>
          <div className="filters" role="group">
            {FILTERS.map((f) => (
              <button
                key={f}
                className={`chip ${filter === f ? "on" : ""}`}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {c.filters[f]}
              </button>
            ))}
          </div>
          <div className="grid">
            {visible.map((p) => {
              const t = p.i18n[lang];
              return (
                <article key={p.id} className="card pop">
                  <span className="course">{t.course}</span>
                  <h3>{t.title}</h3>
                  <p>{t.description}</p>
                  <ul className="tags">
                    {p.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <div className="card-links">
                    {p.github ? (
                      <a href={p.github} target="_blank" rel="noreferrer">
                        {c.code} ↗
                      </a>
                    ) : (
                      <span className="soon">
                        {c.code} · {c.linksSoon}
                      </span>
                    )}
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noreferrer">
                        {c.demo} ↗
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ───────── Habilidades ───────── */}
        <section id="skills" className="container section reveal">
          <h2>{c.skillsTitle}</h2>
          <p className="intro wide">{c.skillsIntro}</p>
          <div className="grid">
            {skills.map((g) => (
              <div key={g.id} className="card">
                <h3>{g.name[lang]}</h3>
                <ul className="tags">
                  {g.items[lang].map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ───────── Aprendizaje ───────── */}
        <section id="learning" className="container section reveal">
          <h2>{c.journey.title}</h2>
          <p className="intro">{c.journey.intro}</p>
          <div className="grid">
            {(["learning", "doing", "next", "certs"] as const).map((k) => (
              <div key={k} className="card">
                <h3>{c.journey[k].title}</h3>
                <p className="sub">{c.journey[k].text}</p>
                {journey[k].length ? (
                  <ul className="list">
                    {journey[k].map((it) => (
                      <li key={it.es}>{it[lang]}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="empty">{c.journey.soon}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ───────── CV ───────── */}
        <section id="cv" className="container section reveal">
          <h2>{c.cvTitle}</h2>
          <p className="intro">{c.cvIntro}</p>
          <div className="cv-grid">
            <div className="cv-col">
            <div className="card">
              <h3>{c.education}</h3>
              <div className="timeline">
                <span className="dot" />
                <strong>{c.degree}</strong>
                <span>{c.school}</span>
                <span className="period">{c.period}</span>
              </div>
            </div>
            <div className="card">
              <h3>{c.activities.title}</h3>
              <p className="club">
                <strong>{c.activities.club}</strong>
              </p>
              <p className="sub">{c.activities.text}</p>
            </div>
            </div>
            <div className="card cv-download">
              <span className="badge">{c.cvSeeking}</span>
              {profile.cv[lang] ? (
                <a className="btn primary" href={profile.cv[lang]} download>
                  ⬇ {c.cvDownload}
                </a>
              ) : (
                <span className="btn disabled" aria-disabled="true">
                  {c.cvSoon}
                </span>
              )}
              <a className="btn" href={profile.links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            </div>
          </div>
        </section>

        {/* ───────── Contacto ───────── */}
        <section id="contact" className="container section contact reveal">
          <h2>{c.contactTitle}</h2>
          <p>{c.contactText}</p>
          <div className="actions center">
            <a className="btn primary" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <button className="btn" onClick={copyEmail}>
              {copied ? c.copied : c.copyEmail}
            </button>
          </div>
          <div className="socials">
            <a href={profile.links.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </section>
      </main>

      <footer className="footer container">
        © {new Date().getFullYear()} {profile.name} · {c.footer}
      </footer>

      <a href="#top" className={`to-top ${showTop ? "show" : ""}`} aria-label={c.top} title={c.top}>
        ↑
      </a>
    </>
  );
}
