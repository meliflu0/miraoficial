import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent, type ComponentType, type SVGProps } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  Sparkles,
  Menu as MenuIcon,
  X,
  Globe,
  ShoppingBag,
  Bot,
  Workflow,
  UtensilsCrossed,
  Check,
  MapPin,
  Phone,
  Clock,
  ChevronDown,
  Zap,
  Heart,
  Eye,
  Rocket,
  Wrench,
  Users,
  ShieldCheck,
  Timer,
  Target,
  Headphones,
  Layers,
} from "lucide-react";
import { WhatsappIcon } from "@/components/icons/WhatsappIcon";
import { InstagramIcon } from "@/components/icons/InstagramIcon";

import logo from "@/assets/mira-logo.asset.json";
import founderImg from "@/assets/founder.jpg";
import pMenu from "@/assets/p-menu.jpg";
import pWeb from "@/assets/p-web.jpg";
import pShop from "@/assets/p-shop.jpg";
import pAuto from "@/assets/p-auto.jpg";
import pBot from "@/assets/p-bot.jpg";
import heroBg from "@/assets/hero-bg.jpg";

type IconComp = ComponentType<SVGProps<SVGSVGElement> & { className?: string }>;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mira Desing & Automation | Diseño Web, Menús y Automatizaciones en Colombia" },
      {
        name: "description",
        content:
          "Agencia especializada en diseño de menús, páginas web, tiendas online y automatizaciones para negocios en Colombia. Moderniza tu negocio y vende más.",
      },
      { property: "og:title", content: "Mira Desing & Automation" },
      {
        property: "og:description",
        content:
          "Automatizamos procesos y diseñamos experiencias digitales que hacen crecer tu negocio.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "Mira Desing & Automation",
          description:
            "Agencia de diseño web, menús digitales, tiendas online, automatizaciones y bots de WhatsApp.",
          areaServed: "Colombia",
          telephone: "+57 320 451 5189",
          address: { "@type": "PostalAddress", addressRegion: "Meta", addressCountry: "CO" },
          sameAs: ["https://instagram.com/tech.parr"],
        }),
      },
    ],
  }),
  component: HomePage,
});

const WHATSAPP_URL =
  "https://wa.me/573204515189?text=Hola%20Mira%2C%20quiero%20agendar%20una%20asesor%C3%ADa%20gratuita.";

const NAV = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Portafolio", href: "#portafolio" },
  { label: "Sobre Nosotros", href: "#nosotros" },
  { label: "FAQ", href: "#faq" },
  { label: "Contacto", href: "#contacto" },
];

const SERVICES = [
  {
    icon: UtensilsCrossed,
    title: "Diseño de Menús",
    desc: "Menús profesionales para restaurantes, cafeterías y negocios gastronómicos.",
    items: ["Menús impresos", "Menús PDF", "Menús QR"],
    span: "md:col-span-2",
    accent: "from-cyan-400/20 to-blue-500/10",
  },
  {
    icon: Globe,
    title: "Diseño Web",
    desc: "Landing pages y sitios corporativos de alto impacto.",
    items: ["Responsive", "SEO básico", "WhatsApp integrado", "Formularios"],
    span: "md:col-span-2",
  },
  {
    icon: ShoppingBag,
    title: "Tiendas Online",
    desc: "E-commerce completos para vender en línea sin fricciones.",
    items: ["Catálogo", "Carrito", "Pagos online", "WhatsApp"],
    span: "md:col-span-2",
  },
  {
    icon: Workflow,
    title: "Automatizaciones",
    desc: "Procesos automáticos que ahorran tiempo y aumentan ventas.",
    items: ["Formularios", "Seguimiento de clientes", "CRM", "Integraciones"],
    span: "md:col-span-2",
  },
  {
    icon: Bot,
    title: "Bots para WhatsApp",
    desc: "Atención inteligente 24/7 directamente en WhatsApp.",
    items: ["Atención automática", "Preguntas frecuentes", "Agendamiento", "Envío de info"],
    span: "md:col-span-2",
  },
];

const PROCESS = [
  { n: "01", t: "Diagnóstico del negocio", d: "Analizamos tu situación actual y oportunidades." },
  { n: "02", t: "Propuesta personalizada", d: "Diseñamos una estrategia clara y a la medida." },
  { n: "03", t: "Diseño y desarrollo", d: "Construimos cada pieza con foco en conversión." },
  { n: "04", t: "Revisión y ajustes", d: "Iteramos contigo hasta lograr el resultado ideal." },
  { n: "05", t: "Entrega y lanzamiento", d: "Publicamos y dejamos todo listo para vender." },
  { n: "06", t: "Soporte y optimización", d: "Acompañamos tu crecimiento con mejoras continuas." },
];

const PORTFOLIO = [
  { img: pMenu, name: "Carta Brasa & Vino", cat: "Diseño de Menús", desc: "Menú QR + impreso premium.", link: "#" },
  { img: pWeb, name: "Lumen Studio", cat: "Landing Page", desc: "Sitio corporativo con SEO.", link: "#" },
  { img: pShop, name: "Nordia Store", cat: "E-commerce", desc: "Tienda online con pagos.", link: "#" },
  { img: pAuto, name: "Flujo CRM", cat: "Automatización", desc: "Seguimiento automático de leads.", link: "#" },
  { img: pBot, name: "BotResto", cat: "Bot WhatsApp", desc: "Reservas y menú 24/7.", link: "#" },
  { img: pMenu, name: "Café Aurora", cat: "Menú Digital", desc: "QR + diseño minimalista.", link: "#" },
];

const BENEFITS: { icon: IconComp; bgIcon: IconComp; t: string; d: string }[] = [
  { icon: Heart, bgIcon: Users, t: "Trato directo con el fundador", d: "Comunicación clara, sin intermediarios." },
  { icon: Zap, bgIcon: Timer, t: "Entregas rápidas", d: "Cronograma realista y cumplido." },
  { icon: Eye, bgIcon: Target, t: "Diseño estratégico", d: "Estética + objetivos de negocio." },
  { icon: Workflow, bgIcon: Layers, t: "Automatización desde el inicio", d: "Pensado para escalar sin caos." },
  { icon: Sparkles, bgIcon: ShieldCheck, t: "Soluciones personalizadas", d: "Nada de plantillas genéricas." },
  { icon: Wrench, bgIcon: Headphones, t: "Soporte continuo", d: "Optimización después del lanzamiento." },
];

const FAQ = [
  {
    q: "¿Cuánto tarda un proyecto web?",
    a: "Una landing page toma entre 7 y 14 días. Un sitio corporativo o tienda online entre 2 y 4 semanas, dependiendo del alcance.",
  },
  {
    q: "¿Qué necesito para comenzar?",
    a: "Solo necesitamos una breve charla para entender tu negocio, tus objetivos y tus referencias visuales. Nosotros nos encargamos del resto.",
  },
  {
    q: "¿Pueden crear mi tienda online?",
    a: "Sí. Diseñamos e implementamos tiendas e-commerce completas con catálogo, carrito, pagos online e integración con WhatsApp.",
  },
  {
    q: "¿Cómo funcionan los bots de WhatsApp?",
    a: "Configuramos un bot inteligente que responde preguntas frecuentes, agenda citas, envía catálogos y deriva conversaciones complejas a un humano.",
  },
  {
    q: "¿Qué métodos de pago aceptan?",
    a: "Transferencia bancaria, Nequi, Daviplata y pagos con tarjeta. Trabajamos con un anticipo del 50% y el saldo contra entrega.",
  },
  {
    q: "¿Ofrecen soporte después de la entrega?",
    a: "Sí. Incluimos un periodo de garantía y ofrecemos planes mensuales de mantenimiento, optimización y nuevas funcionalidades.",
  },
];

const TRUST_LOGOS = ["NOVA", "ATLAS", "ORBIT", "LUMEN", "VERTEX", "PRISMA"];

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="container-x">
        <div
          className={`flex items-center justify-between rounded-full border px-4 py-2 transition-all duration-500 ${
            scrolled
              ? "border-white/10 bg-[oklch(0.13_0.04_265/0.7)] shadow-[0_10px_40px_-10px_oklch(0_0_0/0.5)] backdrop-blur-xl"
              : "border-white/5 bg-[oklch(0.13_0.04_265/0.35)] backdrop-blur-md"
          }`}
        >
          <a href="#inicio" className="flex items-center gap-2.5 pl-1">
            <img
              src={logo.url}
              alt="Mira Desing & Automation"
              className="h-9 w-9 rounded-md object-cover ring-1 ring-white/10"
              width={36}
              height={36}
            />
            <span className="text-sm font-extrabold tracking-tight text-white">
              MIRA<span className="text-[var(--color-accent)]">.</span>
            </span>
          </a>
          <nav className="hidden items-center gap-1 lg:flex">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="rounded-full px-3.5 py-1.5 text-sm font-medium text-white/70 transition-colors hover:bg-white/5 hover:text-white"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-primary !px-2.5 !py-2 !text-xs sm:!px-4 sm:!text-sm"
            >
              <WhatsappIcon className="h-4 w-4 sm:hidden" />
              <span className="hidden sm:inline">Agenda una asesoría</span>
              <ArrowRight className="hidden h-4 w-4 sm:inline" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white lg:hidden"
              aria-label="Abrir menú"
            >
              {open ? <X className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mt-2 overflow-hidden rounded-2xl border border-white/10 bg-[oklch(0.13_0.04_265/0.92)] p-2 backdrop-blur-xl lg:hidden"
            >
              {NAV.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 text-sm text-white/80 hover:bg-white/5"
                >
                  {n.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="inicio"
      ref={ref}
      className="ink-section relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28"
    >
      <motion.div style={{ y, opacity }} className="absolute inset-0 -z-10">
        <img
          src={heroBg}
          alt=""
          aria-hidden
          className="h-full w-full object-cover opacity-40"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-[var(--gradient-ink)] opacity-80" />
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute inset-x-0 top-0 h-[60vh] bg-[var(--gradient-glow)]" />
      </motion.div>

      {/* Floating chips */}
      <FloatingChip className="left-[6%] top-[26%] hidden md:flex" icon={Bot} label="Bot WhatsApp activo" delay={0.6} />
      <FloatingChip className="right-[8%] top-[22%] hidden md:flex" icon={ShoppingBag} label="Pedido recibido +1" delay={0.9} />
      <FloatingChip className="left-[10%] bottom-[22%] hidden lg:flex" icon={Workflow} label="Lead automatizado" delay={1.2} />
      <FloatingChip className="right-[6%] bottom-[28%] hidden lg:flex" icon={Globe} label="Sitio publicado" delay={1.5} />

      <div className="container-x relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mx-auto max-w-4xl text-center"
        >
          <span className="eyebrow-dark mb-6">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-[var(--color-accent)]" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
            </span>
            Agencia digital · Colombia
          </span>
          <h1 className="h1 text-white">
            Automatizamos procesos y diseñamos{" "}
            <span className="text-gradient">experiencias digitales</span> que hacen crecer tu
            negocio.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base text-white/70 md:text-lg">
            Mira Desing & Automation ayuda a negocios locales y digitales a vender más mediante
            diseño estratégico, páginas web profesionales y automatizaciones inteligentes.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-primary">
              Agenda una asesoría gratuita
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#servicios" className="btn-ghost-dark">
              Ver servicios
            </a>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { k: "+50", v: "proyectos realizados" },
              { k: "Diseño", v: "+ Automatización" },
              { k: "Colombia", v: "atención nacional" },
            ].map((m, i) => (
              <motion.div
                key={m.v}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1, duration: 0.6 }}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-md"
              >
                <div className="text-2xl font-extrabold text-white md:text-3xl">{m.k}</div>
                <div className="mt-1 text-xs uppercase tracking-wider text-white/55">{m.v}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FloatingChip({
  className = "",
  icon: Icon,
  label,
  delay = 0,
}: {
  className?: string;
  icon: typeof Bot;
  label: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.6 }}
      className={`absolute z-0 ${className}`}
    >
      <div className="animate-float-slow flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-2 text-xs font-medium text-white/85 shadow-[0_10px_40px_-10px_oklch(0_0_0/0.6)] backdrop-blur-xl">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--gradient-primary)] text-white">
          <Icon className="h-3 w-3" />
        </span>
        {label}
      </div>
    </motion.div>
  );
}

function Trust() {
  return (
    <section className="border-y border-border bg-muted/40 py-12">
      <div className="container-x">
        <p className="mb-6 text-center text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Negocios que confían en soluciones digitales modernas
        </p>
        <div className="grid grid-cols-3 items-center gap-6 opacity-60 md:grid-cols-6">
          {TRUST_LOGOS.map((l) => (
            <div
              key={l}
              className="text-center text-lg font-extrabold tracking-[0.25em] text-foreground/60"
            >
              {l}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="servicios" className="section-y relative">
      <div className="container-x">
        <SectionHeader
          eyebrow="Servicios"
          title={
            <>
              Todo lo que tu negocio necesita,{" "}
              <span className="text-gradient">en un solo lugar.</span>
            </>
          }
          desc="Combinamos diseño estratégico y automatización inteligente para que cada pieza trabaje a tu favor."
        />
        <div className="mt-14 grid auto-rows-[minmax(220px,auto)] grid-cols-1 gap-4 md:grid-cols-4">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.title} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ s, i }: { s: (typeof SERVICES)[number]; i: number }) {
  const Icon = s.icon;
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: i * 0.05 }}
      className={`card-lift group relative overflow-hidden p-6 md:p-8 ${s.span ?? ""}`}
    >
      <div
        className={`pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gradient-to-br ${
          s.accent ?? "from-blue-500/10 to-cyan-400/5"
        } blur-2xl transition-opacity group-hover:opacity-100`}
      />
      <div className="relative flex h-full flex-col">
        <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border bg-muted/60 text-primary">
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="text-xl font-extrabold tracking-tight md:text-2xl">{s.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground md:text-base">{s.desc}</p>
        <ul className="mt-5 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
          {s.items.map((it) => (
            <li key={it} className="flex items-center gap-2 text-foreground/80">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Check className="h-3 w-3" />
              </span>
              {it}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

function Process() {
  return (
    <section className="ink-section relative section-y overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="container-x relative">
        <SectionHeader
          dark
          eyebrow="Proceso"
          title={
            <>
              Así <span className="text-gradient">trabajamos</span>
            </>
          }
          desc="Un proceso simple y transparente, pensado para resultados reales."
        />

        <div className="relative mt-16">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/15 to-transparent md:block" />
          <div className="space-y-8 md:space-y-14">
            {PROCESS.map((p, i) => (
              <motion.div
                key={p.n}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                className={`relative md:grid md:grid-cols-2 md:items-center md:gap-10 ${
                  i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className={`${i % 2 === 1 ? "md:text-left" : "md:text-right"}`}>
                  <div className="text-xs font-mono tracking-widest text-[var(--color-accent)]">
                    PASO {p.n}
                  </div>
                  <h3 className="mt-2 text-2xl font-extrabold text-white md:text-3xl">{p.t}</h3>
                  <p className="mt-2 text-white/65">{p.d}</p>
                </div>
                <div className="mt-4 md:mt-0">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md">
                    <div className="flex items-center justify-between">
                      <span className="text-5xl font-extrabold text-white/15">{p.n}</span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--gradient-primary)] text-white">
                        <Sparkles className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </div>
                <span className="absolute left-1/2 hidden h-3 w-3 -translate-x-1/2 rounded-full bg-[var(--color-accent)] shadow-[0_0_0_6px_oklch(0.74_0.14_207/0.15)] md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  return (
    <section id="portafolio" className="section-y">
      <div className="container-x">
        <SectionHeader
          eyebrow="Portafolio"
          title={
            <>
              Proyectos que <span className="text-gradient">hablan por sí solos.</span>
            </>
          }
          desc="Una selección de trabajos en menús, web, e-commerce, automatización y bots."
        />
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO.map((p, i) => (
            <motion.figure
              key={p.name + i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              className={`group relative overflow-hidden rounded-3xl border bg-card ${
                i === 0 ? "lg:row-span-2" : ""
              }`}
            >
              <a
                href={p.link}
                target={p.link && p.link !== "#" ? "_blank" : undefined}
                rel="noreferrer"
                aria-label={`Ver proyecto ${p.name}`}
                className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
              >
                <div className={`relative ${i === 0 ? "aspect-[3/4]" : "aspect-[4/3]"} overflow-hidden`}>
                  <img
                    src={p.img}
                    alt={p.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.13_0.04_265/0.95)] via-[oklch(0.13_0.04_265/0.2)] to-transparent" />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6 text-white">
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
                      {p.cat}
                    </div>
                    <div className="mt-1 text-xl font-extrabold">{p.name}</div>
                    <p className="mt-1 text-sm text-white/70">{p.desc}</p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 backdrop-blur transition-all group-hover:bg-[var(--color-accent)] group-hover:text-[var(--color-secondary)]">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </figcaption>
              </a>
            </motion.figure>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <Link to="/portafolio" className="btn-primary">
            Descubre más proyectos
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="nosotros" className="section-y bg-muted/40">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-[var(--gradient-primary)] opacity-20 blur-2xl" />
            <div className="overflow-hidden rounded-3xl border bg-card">
              <img
                src={founderImg}
                alt="Erik Santiago Parra Perez, fundador de Mira"
                loading="lazy"
                width={768}
                height={960}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden rounded-2xl border bg-card p-4 shadow-[var(--shadow-elevated)] md:block">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--gradient-primary)] text-white">
                  <Rocket className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-bold">Erik Santiago Parra Perez</div>
                  <div className="text-xs text-muted-foreground">Fundador & Director</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="eyebrow">Sobre Nosotros</span>
            <h2 className="h2 mt-4">
              Conoce a <span className="text-gradient">Mira Desing & Automation</span>
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Mira Desing & Automation es una agencia independiente creada por{" "}
              <strong className="text-foreground">Erik Santiago Parra Perez</strong>, especializada
              en diseño digital, desarrollo web y automatización de procesos para negocios que
              buscan crecer de forma profesional.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {["Cercanía", "Innovación", "Transparencia", "Rapidez", "Resultados", "Calidad"].map(
                (v) => (
                  <div
                    key={v}
                    className="rounded-xl border bg-background px-4 py-3 text-sm font-semibold"
                  >
                    {v}
                  </div>
                ),
              )}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-primary">
                Hablemos
                <WhatsappIcon className="h-4 w-4" />
              </a>
              <a href="#portafolio" className="btn-ghost">
                Ver portafolio
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="section-y">
      <div className="container-x">
        <SectionHeader
          eyebrow="Beneficios"
          title={
            <>
              ¿Por qué <span className="text-gradient">elegirnos?</span>
            </>
          }
          desc="Lo que nos diferencia de una agencia tradicional."
        />
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((b, i) => {
            const Icon = b.icon;
            const BgIcon = b.bgIcon;
            return (
              <motion.div
                key={b.t}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="card-lift group relative overflow-hidden p-6"
              >
                <BgIcon
                  className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 text-primary/[0.06] transition-all duration-500 group-hover:text-primary/[0.12] group-hover:scale-110"
                  strokeWidth={1.25}
                />
                <div className="relative">
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--gradient-primary)] text-white shadow-[var(--shadow-elevated)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-extrabold">{b.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{b.d}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="section-y bg-muted/40">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <span className="eyebrow">FAQ</span>
            <h2 className="h2 mt-4">
              Preguntas <span className="text-gradient">frecuentes</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              ¿No encuentras lo que buscas? Escríbenos por WhatsApp y te respondemos al momento.
            </p>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-primary mt-6">
              Escribir por WhatsApp
              <WhatsappIcon className="h-4 w-4" />
            </a>
          </div>
          <div className="space-y-3">
            {FAQ.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q} className="overflow-hidden rounded-2xl border bg-card">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-base font-semibold md:text-lg">{item.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-primary" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-muted-foreground">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function CtaBanner() {
  return (
    <section className="ink-section relative section-y overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute inset-x-0 top-0 h-full bg-[var(--gradient-glow)] opacity-80" />
      <div className="container-x relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="eyebrow-dark">
            <Sparkles className="h-3 w-3" />
            Tu próximo paso
          </span>
          <h2 className="h2 mt-6 text-white">
            Tu negocio merece una{" "}
            <span className="text-gradient">presencia digital que venda</span> por ti.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-white/70">
            Agenda una asesoría gratuita y descubre cómo podemos transformar tu negocio en una
            semana.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-primary">
              <WhatsappIcon className="h-4 w-4" />
              Hablar por WhatsApp
            </a>
            <a href="tel:+573204515189" className="btn-ghost-dark">
              <Phone className="h-4 w-4" />
              +57 320 451 5189
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const SERVICE_OPTIONS = [
  "Diseño de Menús",
  "Diseño Web",
  "Tienda Online",
  "Automatización",
  "Bot de WhatsApp",
  "Otro",
];

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim().slice(0, 100);
    const business = String(data.get("business") ?? "").trim().slice(0, 100);
    const phone = String(data.get("phone") ?? "").trim().slice(0, 30);
    const email = String(data.get("email") ?? "").trim().slice(0, 120);
    const service = String(data.get("service") ?? "").trim();
    const message = String(data.get("message") ?? "").trim().slice(0, 1000);

    const text = [
      `Hola Mira, soy ${name}.`,
      business && `Negocio: ${business}`,
      phone && `Teléfono: ${phone}`,
      email && `Email: ${email}`,
      service && `Servicio de interés: ${service}`,
      message && `Mensaje: ${message}`,
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/573204515189?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
    form.reset();
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contacto" className="section-y">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <span className="eyebrow">Contacto</span>
            <h2 className="h2 mt-4">
              Cuéntanos sobre <span className="text-gradient">tu proyecto.</span>
            </h2>
            <p className="mt-5 max-w-md text-muted-foreground">
              Responde el formulario y recibe una propuesta personalizada en menos de 24 horas.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <InfoCard icon={WhatsappIcon} iconBg="bg-[#25D366]" title="WhatsApp" value="+57 320 451 5189" href={WHATSAPP_URL} />
              <InfoCard icon={InstagramIcon} iconBg="bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#bc1888]" title="Instagram" value="@tech.parr" href="https://instagram.com/tech.parr" />
              <InfoCard icon={MapPin} iconBg="bg-[#EA4335]" title="Ubicación" value="Meta, Colombia" />
              <InfoCard
                icon={Clock}
                iconBg="bg-[#2563EB]"
                title="Atención"
                value={"Lun–Vie 9:00–18:00\nSáb 9:00–13:00"}
              />
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="rounded-3xl border bg-card p-6 shadow-[var(--shadow-soft)] md:p-8"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field name="name" label="Nombre" required maxLength={100} placeholder="Tu nombre" />
              <Field name="business" label="Negocio" maxLength={100} placeholder="Nombre del negocio" />
              <Field name="phone" label="Teléfono" required maxLength={30} placeholder="+57 ..." />
              <Field name="email" label="Email" type="email" maxLength={120} placeholder="tucorreo@ejemplo.com" />
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-sm font-semibold">Servicio de interés</label>
                <select
                  name="service"
                  defaultValue=""
                  className="w-full rounded-xl border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                >
                  <option value="" disabled>
                    Selecciona un servicio
                  </option>
                  {SERVICE_OPTIONS.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-sm font-semibold">Mensaje</label>
                <textarea
                  name="message"
                  rows={4}
                  maxLength={1000}
                  placeholder="Cuéntanos qué necesitas..."
                  className="w-full resize-none rounded-xl border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
            <button type="submit" className="btn-primary mt-6 w-full justify-center">
              Enviar por WhatsApp
              <ArrowRight className="h-4 w-4" />
            </button>
            <AnimatePresence>
              {submitted && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 flex items-center justify-center gap-2 text-sm text-[var(--color-success)]"
                >
                  <Check className="h-4 w-4" /> Abriendo WhatsApp con tu mensaje...
                </motion.p>
              )}
            </AnimatePresence>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Al enviar aceptas ser contactado vía WhatsApp.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  required,
  type = "text",
  maxLength,
  placeholder,
}: {
  name: string;
  label: string;
  required?: boolean;
  type?: string;
  maxLength?: number;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold">
        {label} {required && <span className="text-primary">*</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        maxLength={maxLength}
        placeholder={placeholder}
        className="w-full rounded-xl border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}

function InfoCard({
  icon: Icon,
  iconBg,
  title,
  value,
  href,
}: {
  icon: IconComp;
  iconBg?: string;
  title: string;
  value: string;
  href?: string;
}) {
  const Comp = href ? "a" : "div";
  return (
    <Comp
      href={href}
      target={href ? "_blank" : undefined}
      rel={href ? "noreferrer" : undefined}
      className="card-lift block p-5"
    >
      <div className="flex items-start gap-4">
        <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white shadow-md ${iconBg ?? "bg-[var(--gradient-primary)]"}`}>
          <Icon className="h-5 w-5" />
        </span>
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {title}
          </div>
          <div className="mt-0.5 whitespace-pre-line text-sm font-semibold text-foreground">
            {value}
          </div>
        </div>
      </div>
    </Comp>
  );
}

function SectionHeader({
  eyebrow,
  title,
  desc,
  dark = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  desc?: string;
  dark?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="mx-auto max-w-2xl text-center"
    >
      <span className={dark ? "eyebrow-dark" : "eyebrow"}>{eyebrow}</span>
      <h2 className={`h2 mt-5 ${dark ? "text-white" : ""}`}>{title}</h2>
      {desc && (
        <p className={`mx-auto mt-4 max-w-xl text-base md:text-lg ${dark ? "text-white/65" : "text-muted-foreground"}`}>
          {desc}
        </p>
      )}
    </motion.div>
  );
}

function Footer() {
  return (
    <footer className="ink-section relative overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="container-x relative py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <img
                src={logo.url}
                alt="Mira"
                width={36}
                height={36}
                className="h-9 w-9 rounded-md object-cover ring-1 ring-white/10"
              />
              <span className="text-sm font-extrabold tracking-tight text-white">
                MIRA<span className="text-[var(--color-accent)]">.</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-white/60">
              Diseño digital, desarrollo web y automatización para negocios que quieren crecer en
              serio.
            </p>
          </div>
          <FooterCol title="Empresa" links={[["Sobre Nosotros", "#nosotros"], ["Portafolio", "#portafolio"], ["FAQ", "#faq"]]} />
          <FooterCol
            title="Servicios"
            links={[
              ["Diseño de Menús", "#servicios"],
              ["Diseño Web", "#servicios"],
              ["Tiendas Online", "#servicios"],
              ["Automatizaciones", "#servicios"],
              ["Bots WhatsApp", "#servicios"],
            ]}
          />
          <div>
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-white">Contacto</h4>
            <ul className="mt-4 space-y-2 text-sm text-white/65">
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5" /> +57 320 451 5189
              </li>
              <li className="flex items-center gap-2">
                <InstagramIcon className="h-3.5 w-3.5" /> @tech.parr
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5" /> Meta, Colombia
              </li>
            </ul>
            <div className="mt-4 flex gap-2">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-primary !py-2 !px-4 !text-xs">
                <WhatsappIcon className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/45 md:flex-row">
          <p>© 2026 Mira Desing & Automation. Todos los derechos reservados.</p>
          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link to="/terminos" className="transition-colors hover:text-white">
              Términos y Condiciones
            </Link>
            <Link to="/privacidad" className="transition-colors hover:text-white">
              Política de Privacidad
            </Link>
          </nav>
          <p className="flex items-center gap-1">
            Hecho con <Heart className="h-3 w-3 text-[var(--color-accent)]" /> en Colombia
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h4 className="text-sm font-extrabold uppercase tracking-wider text-white">{title}</h4>
      <ul className="mt-4 space-y-2 text-sm">
        {links.map(([label, href]) => (
          <li key={label}>
            <a href={href} className="text-white/65 transition-colors hover:text-white">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FloatingWhatsapp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Hablar por WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[oklch(0.72_0.17_160)] text-white shadow-[0_20px_60px_-10px_oklch(0.72_0.17_160/0.6)] transition-transform hover:scale-110"
    >
      <WhatsappIcon className="h-6 w-6" />
      <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[oklch(0.72_0.17_160)]" />
    </a>
  );
}

function HomePage() {
  return (
    <main className="overflow-x-clip">
      <Header />
      <Hero />
      <Trust />
      <Services />
      <Process />
      <Portfolio />
      <About />
      <Benefits />
      <Faq />
      <CtaBanner />
      <Contact />
      <Footer />
      <FloatingWhatsapp />
    </main>
  );
}

// Silence unused import warning for icons available for future sections
void Users;
