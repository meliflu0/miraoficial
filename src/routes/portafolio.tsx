import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/portafolio")({
  head: () => ({
    meta: [
      { title: "Portafolio | Mira Design & Automation" },
      {
        name: "description",
        content:
          "Explora más proyectos de Mira Design & Automation: menús, sitios web, tiendas online, automatizaciones y bots de WhatsApp.",
      },
      { property: "og:title", content: "Portafolio | Mira Design & Automation" },
      {
        property: "og:description",
        content: "Más proyectos realizados por la agencia.",
      },
    ],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <main className="ink-section relative min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="container-x relative py-28 md:py-36">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Volver al inicio
        </Link>
        <div className="mx-auto mt-10 max-w-2xl text-center">
          <span className="eyebrow-dark">Portafolio completo</span>
          <h1 className="h1 mt-5 text-white">
            Más proyectos <span className="text-gradient">muy pronto.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-white/65">
            Estamos preparando esta sección con nuevos casos de estudio en diseño de menús, web,
            e-commerce, automatizaciones y bots. Vuelve pronto.
          </p>
          <Link to="/" className="btn-primary mt-9">
            Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}
