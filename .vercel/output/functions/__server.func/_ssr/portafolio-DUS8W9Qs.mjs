import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { A as ArrowLeft } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
function PortfolioPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "ink-section relative min-h-[100svh] overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid-bg opacity-40" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x relative py-28 md:py-36", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-white", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
        " Volver al inicio"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto mt-10 max-w-2xl text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow-dark", children: "Portafolio completo" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1 mt-5 text-white", children: [
          "Más proyectos ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient", children: "muy pronto." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mx-auto mt-5 max-w-xl text-white/65", children: "Estamos preparando esta sección con nuevos casos de estudio en diseño de menús, web, e-commerce, automatizaciones y bots. Vuelve pronto." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "btn-primary mt-9", children: "Volver al inicio" })
      ] })
    ] })
  ] });
}
export {
  PortfolioPage as component
};
