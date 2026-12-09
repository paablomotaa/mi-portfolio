"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Mail, MapPin, Plus } from "lucide-react";
import { ME, STUDIES, STACK, JOBS, PROJECTS } from "@/data/portfolio";
import { sceneState } from "./Scene";

const Scene = dynamic(() => import("./Scene"), { ssr: false });
const NAV = [["sobre-mi", "Sobre mí"], ["stack", "Stack"], ["experiencia", "Experiencia"], ["proyectos", "Proyectos"], ["contacto", "Contacto"]];

function Section({ id, title, children }) {
  return (
    <section id={id} className="mx-auto grid max-w-6xl gap-8 border-t border-white/10 px-6 py-24 md:grid-cols-[13rem_1fr] md:px-10">
      <h2 className="font-display text-sm font-medium text-mag md:pt-1">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

function Photo({ src, name }) {
  const [ok, setOk] = useState(true);
  return (
    <figure className="relative mx-auto w-full max-w-xs lg:max-w-none">
      <div className="relative aspect-[4/5] overflow-hidden border border-white/15 bg-white/[0.03]">
        {ok ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={`Foto de ${name}`} onError={() => setOk(false)} className="size-full object-cover grayscale contrast-110 transition duration-500 hover:grayscale-0" />
        ) : (
          <p className="grid size-full place-items-center p-6 text-center font-mono text-xs text-mute">Añade tu foto en public/foto.jpg</p>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-mag/25 to-transparent mix-blend-screen" />
      </div>
      <span className="absolute -left-2 -top-2 size-5 border-l-2 border-t-2 border-cy" />
      <span className="absolute -bottom-2 -right-2 size-5 border-b-2 border-r-2 border-mag" />
    </figure>
  );
}

function Job({ job, open, onToggle }) {
  return (
    <div className="border-b border-white/10">
      <button onClick={onToggle} aria-expanded={open} className="flex w-full items-center justify-between gap-4 py-5 text-left">
        <span className="text-lg font-medium md:text-xl">{job.t}</span>
        <Plus className={`size-5 shrink-0 text-mag transition-transform ${open ? "rotate-45" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            {job.d.map((x) => (
              <li key={x} className="max-w-prose pb-3 pl-4 text-mute before:mr-3 before:text-cy before:content-['>']">{x}</li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Portfolio() {
  const root = useRef(null);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(0);
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({ start: 0, end: "max", onUpdate: (s) => (sceneState.p = s.progress) });
      if (!calm) gsap.from(".w", { yPercent: 115, duration: 1, stagger: 0.07, ease: "power4.out", delay: 0.15 });
    }, root);
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    NAV.forEach(([id]) => io.observe(document.getElementById(id)));
    return () => { ctx.revert(); io.disconnect(); };
  }, []);

  const accent = (c) => ({ onMouseEnter: () => (sceneState.accent = c), onMouseLeave: () => (sceneState.accent = "#ff2e88") });
  const headline = "Software de la base de datos a la interfaz".split(" ");

  return (
    <div ref={root} className="relative">
      <div className="absolute inset-x-0 top-0 z-0 h-[48vh] md:fixed md:inset-0 md:h-auto"><Scene /></div>
      <motion.div style={{ scaleY: bar }} className="fixed left-0 top-0 z-40 h-screen w-px origin-top bg-mag" />

      <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between px-6 py-5 md:px-10">
        <a href="#" className="font-mono text-sm text-ice">~/{ME.handle}</a>
        <nav className="hidden gap-6 text-sm md:flex">
          {NAV.map(([id, l]) => (
            <a key={id} href={`#${id}`} className={`relative pb-1 transition-colors ${active === id ? "text-ice" : "text-mute hover:text-ice"}`}>
              {l}
              {active === id && <motion.span layoutId="nav" className="absolute inset-x-0 -bottom-px h-px bg-cy" />}
            </a>
          ))}
        </nav>
      </header>

      <main className="relative z-10">
        <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-end px-6 pb-16 pt-[50vh] md:justify-center md:pb-0 md:pt-0 md:px-10">
          <p className="glitch mb-6 w-fit font-mono text-sm text-cy">{ME.name} · {ME.role}</p>
          <h1 className="max-w-3xl font-display text-4xl font-semibold leading-[1.1] md:text-6xl">
            {headline.map((w, i) => (
              <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom"><span className="w inline-block">{w}</span></span>
            ))}
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-mute">
            Estudio Desarrollo de Aplicaciones Web en el IES Belén de Málaga. Trabajo con Java en el servidor, React en el cliente y tengo base en inteligencia artificial y datos.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#proyectos" className="border border-mag bg-mag/10 px-6 py-3 text-sm font-medium transition-colors hover:bg-mag hover:text-black">Ver proyectos</a>
            <a href="#contacto" className="border border-white/20 px-6 py-3 text-sm transition-colors hover:border-cy hover:text-cy">Contactar</a>
          </div>
        </section>

        <div className="bg-void/80 backdrop-blur-[3px]">
          <Section id="sobre-mi" title="Sobre mí">
            <div className="grid gap-12 lg:grid-cols-[1fr_18rem]">
            <div className="order-last lg:order-first">
            <p className="max-w-prose text-xl leading-relaxed">
              Me interesa el desarrollo de software completo: frontend, backend, aplicaciones web y móviles, bases de datos e inteligencia artificial. Aprendo probando herramientas nuevas y construyendo proyectos propios que resuelvan algo útil.
            </p>
            <p className="mt-4 flex items-center gap-2 text-mute"><MapPin className="size-4 text-cy" /> Málaga, Andalucía</p>
            <h3 className="mb-2 mt-12 font-display text-sm text-mute">Formación</h3>
            <ul>
              {STUDIES.map((s) => (
                <li key={s.t} className="flex items-baseline justify-between gap-4 border-b border-white/10 py-4">
                  <span>{s.t} <span className="block text-sm text-mute">{s.s}</span></span>
                  {s.now && <span className="shrink-0 border border-cy px-2 py-0.5 text-xs text-cy">En curso</span>}
                </li>
              ))}
            </ul>
            </div>
            <Photo src={ME.photo} name={ME.name} />
            </div>
          </Section>

          <Section id="stack" title="Stack">
            <p className="mb-8 max-w-prose text-mute">Pasa el cursor por un grupo y el núcleo 3D cambia de color. Las marcadas como «ampliando» son lo que estoy estudiando ahora.</p>
            <div className="grid gap-px bg-white/10 sm:grid-cols-2">
              {STACK.map((g) => (
                <div key={g.g} {...accent(g.c)} className="bg-void p-6 transition-colors hover:bg-white/[0.03]">
                  <h3 className="mb-4 font-display text-base" style={{ color: g.c }}>{g.g}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {g.items.map((t) => (
                      <li key={t} className="border px-3 py-1 text-sm" style={{ borderColor: g.learning.includes(t) ? g.c : "rgb(255 255 255 / .15)" }}>
                        {t}{g.learning.includes(t) && <span className="ml-2 text-xs text-mute">ampliando</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Section>

          <Section id="experiencia" title="Experiencia">
            {JOBS.map((j, i) => <Job key={j.t} job={j} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />)}
          </Section>

          <Section id="proyectos" title="Proyectos">
            {PROJECTS.map((p) => (
              <a key={p.t} href={p.href} className="group flex items-start justify-between gap-6 border-b border-white/10 py-7">
                <div>
                  <h3 className="font-display text-xl transition-colors group-hover:text-cy">{p.t}</h3>
                  <p className="mt-2 max-w-prose text-mute">{p.d}</p>
                  <ul className="mt-4 flex flex-wrap gap-2 font-mono text-xs text-mute">{p.tags.map((t) => <li key={t} className="border border-white/15 px-2 py-0.5">{t}</li>)}</ul>
                </div>
                <ArrowUpRight className="size-6 shrink-0 text-mute transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cy" />
              </a>
            ))}
          </Section>

          <Section id="contacto" title="Contacto">
            <p className="max-w-xl font-display text-3xl leading-tight md:text-4xl">¿Tienes unas prácticas o un proyecto en mente?</p>
            <a href={`mailto:${ME.email}`} className="mt-8 inline-flex items-center gap-3 border border-mag px-6 py-3 transition-colors hover:bg-mag hover:text-black"><Mail className="size-5" /> {ME.email}</a>
            <ul className="mt-8 flex gap-6 text-mute">{ME.links.map((l) => <li key={l.label}><a href={l.href} className="underline decoration-white/20 underline-offset-4 hover:text-cy">{l.label}</a></li>)}</ul>
          </Section>

          <footer className="mx-auto max-w-6xl px-6 py-8 text-sm text-mute md:px-10">© 2026 {ME.name}</footer>
        </div>
      </main>
    </div>
  );
}
