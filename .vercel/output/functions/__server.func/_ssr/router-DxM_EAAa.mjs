import { Q as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { c as createRouter, a as createRootRouteWithContext, u as useRouter, L as Link, O as Outlet, H as HeadContent, S as Scripts, b as createFileRoute, l as lazyRouteComponent } from "../_libs/tanstack__react-router.mjs";
import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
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
const url = "/__l5e/assets-v1/2411fd57-8458-49ae-9f41-3f91d8d5aec5/mira-logo.jpg";
const logo = {
  url
};
const appCss = "/assets/styles-BFpfYrFS.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-7xl font-extrabold tracking-tight text-foreground", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Página no encontrada" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "La página que buscas no existe o fue movida." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "btn-primary", children: "Volver al inicio" }) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  reactExports.useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "No pudimos cargar esta página" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Algo salió mal. Intenta recargar o vuelve al inicio." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "btn-primary",
          children: "Reintentar"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/", className: "btn-ghost", children: "Inicio" })
    ] })
  ] }) });
}
const Route$4 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#020617" },
      { title: "Mira Desing & Automation | Diseño Web, Menús y Automatizaciones en Colombia" },
      {
        name: "description",
        content: "Agencia especializada en diseño de menús, páginas web, tiendas online y automatizaciones para negocios en Colombia. Moderniza tu negocio y vende más."
      },
      {
        name: "keywords",
        content: "diseño web colombia, automatizaciones para negocios, bots whatsapp colombia, agencia digital colombia, diseño de menús profesionales, tiendas online colombia"
      },
      { name: "author", content: "Mira Desing & Automation" },
      { property: "og:title", content: "Mira Desing & Automation | Diseño y Automatización" },
      {
        property: "og:description",
        content: "Diseño estratégico, páginas web profesionales y automatizaciones inteligentes para hacer crecer tu negocio."
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Mira Desing & Automation" },
      { name: "twitter:card", content: "summary_large_image" }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", href: logo.url },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "es", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$4.useRouteContext();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) });
}
const $$splitComponentImporter$3 = () => import("./terminos-6aOkZgG4.mjs");
const Route$3 = createFileRoute("/terminos")({
  head: () => ({
    meta: [{
      title: "Términos y Condiciones | Mira Desing & Automation"
    }, {
      name: "description",
      content: "Términos y condiciones de uso de los servicios de Mira Desing & Automation conforme a la legislación colombiana."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./privacidad-C9haIma6.mjs");
const Route$2 = createFileRoute("/privacidad")({
  head: () => ({
    meta: [{
      title: "Política de Privacidad | Mira Desing & Automation"
    }, {
      name: "description",
      content: "Política de tratamiento de datos personales de Mira Desing & Automation conforme a la Ley 1581 de 2012 y el Decreto 1377 de 2013 de Colombia."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./portafolio-DUS8W9Qs.mjs");
const Route$1 = createFileRoute("/portafolio")({
  head: () => ({
    meta: [{
      title: "Portafolio | Mira Desing & Automation"
    }, {
      name: "description",
      content: "Explora más proyectos de Mira Desing & Automation: menús, sitios web, tiendas online, automatizaciones y bots de WhatsApp."
    }, {
      property: "og:title",
      content: "Portafolio | Mira Desing & Automation"
    }, {
      property: "og:description",
      content: "Más proyectos realizados por la agencia."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./index-CW8-TCVW.mjs");
const Route = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "Mira Desing & Automation | Diseño Web, Menús y Automatizaciones en Colombia"
    }, {
      name: "description",
      content: "Agencia especializada en diseño de menús, páginas web, tiendas online y automatizaciones para negocios en Colombia. Moderniza tu negocio y vende más."
    }, {
      property: "og:title",
      content: "Mira Desing & Automation"
    }, {
      property: "og:description",
      content: "Automatizamos procesos y diseñamos experiencias digitales que hacen crecer tu negocio."
    }, {
      property: "og:url",
      content: "/"
    }],
    links: [{
      rel: "canonical",
      href: "/"
    }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        name: "Mira Desing & Automation",
        description: "Agencia de diseño web, menús digitales, tiendas online, automatizaciones y bots de WhatsApp.",
        areaServed: "Colombia",
        telephone: "+57 320 451 5189",
        address: {
          "@type": "PostalAddress",
          addressRegion: "Meta",
          addressCountry: "CO"
        },
        sameAs: ["https://instagram.com/tech.parr"]
      })
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const TerminosRoute = Route$3.update({
  id: "/terminos",
  path: "/terminos",
  getParentRoute: () => Route$4
});
const PrivacidadRoute = Route$2.update({
  id: "/privacidad",
  path: "/privacidad",
  getParentRoute: () => Route$4
});
const PortafolioRoute = Route$1.update({
  id: "/portafolio",
  path: "/portafolio",
  getParentRoute: () => Route$4
});
const IndexRoute = Route.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$4
});
const rootRouteChildren = {
  IndexRoute,
  PortafolioRoute,
  PrivacidadRoute,
  TerminosRoute
};
const routeTree = Route$4._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  logo as l,
  router as r
};
