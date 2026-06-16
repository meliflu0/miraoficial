import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/terminos")({
  head: () => ({
    meta: [
      { title: "Términos y Condiciones | Mira Desing & Automation" },
      {
        name: "description",
        content:
          "Términos y condiciones de uso de los servicios de Mira Desing & Automation conforme a la legislación colombiana.",
      },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <main className="bg-background">
      <div className="container-x py-24 md:py-32">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Volver al inicio
        </Link>
        <article className="prose prose-neutral mx-auto mt-10 max-w-3xl">
          <span className="eyebrow">Legal</span>
          <h1 className="h2 mt-4">Términos y Condiciones</h1>
          <p className="mt-4 text-sm text-muted-foreground">
            Última actualización: 11 de junio de 2026
          </p>

          <section className="mt-10 space-y-6 text-foreground/80">
            <p>
              Los presentes Términos y Condiciones regulan el uso del sitio web y la contratación
              de los servicios prestados por <strong>Mira Desing & Automation</strong>, agencia
              independiente operada por Erik Santiago Parra Perez, con domicilio comercial en el
              departamento del Meta, Colombia (en adelante, "la Agencia"). Al acceder al sitio o
              contratar nuestros servicios, el usuario acepta plenamente estas condiciones.
            </p>

            <h2 className="text-xl font-extrabold text-foreground">1. Objeto</h2>
            <p>
              La Agencia presta servicios de diseño de menús, diseño web, tiendas online,
              automatizaciones de procesos y bots conversacionales para WhatsApp, conforme a las
              propuestas y cotizaciones aceptadas por escrito o por medios electrónicos por el
              cliente.
            </p>

            <h2 className="text-xl font-extrabold text-foreground">2. Aceptación y formación del contrato</h2>
            <p>
              La relación contractual se perfecciona cuando el cliente acepta la propuesta
              comercial y realiza el pago del anticipo correspondiente. Toda comunicación digital
              (correo electrónico, WhatsApp, formularios) constituye prueba válida en los términos
              de la Ley 527 de 1999 sobre comercio electrónico.
            </p>

            <h2 className="text-xl font-extrabold text-foreground">3. Pagos</h2>
            <p>
              Salvo pacto en contrario, los servicios se cobran con un anticipo del 50% al inicio
              del proyecto y el saldo del 50% contra entrega. Los precios se expresan en pesos
              colombianos (COP) y no incluyen impuestos cuando aplique.
            </p>

            <h2 className="text-xl font-extrabold text-foreground">4. Plazos y entregables</h2>
            <p>
              Los cronogramas se acuerdan con cada cliente. Los retrasos atribuibles al cliente
              (falta de información, contenidos o aprobaciones) podrán extender los plazos sin
              responsabilidad para la Agencia.
            </p>

            <h2 className="text-xl font-extrabold text-foreground">5. Propiedad intelectual</h2>
            <p>
              Una vez efectuado el pago total, el cliente adquiere los derechos patrimoniales sobre
              los entregables finales, conforme a la Ley 23 de 1982 y la Decisión Andina 351. La
              Agencia conserva la autoría moral y el derecho a exhibir los trabajos en su
              portafolio.
            </p>

            <h2 className="text-xl font-extrabold text-foreground">6. Garantía y soporte</h2>
            <p>
              Se ofrece garantía de 30 días sobre defectos de funcionamiento posteriores a la
              entrega. No cubre cambios solicitados después de la aprobación final, fallos por
              terceros (hosting, dominios, plataformas externas) ni modificaciones realizadas por
              el cliente.
            </p>

            <h2 className="text-xl font-extrabold text-foreground">7. Confidencialidad</h2>
            <p>
              La Agencia se obliga a mantener bajo reserva la información sensible del cliente,
              salvo autorización expresa o requerimiento de autoridad competente.
            </p>

            <h2 className="text-xl font-extrabold text-foreground">8. Limitación de responsabilidad</h2>
            <p>
              La Agencia no será responsable por lucro cesante, daños indirectos o por el uso que
              el cliente o terceros hagan de los entregables. La responsabilidad máxima se limita
              al valor pagado por el servicio contratado.
            </p>

            <h2 className="text-xl font-extrabold text-foreground">9. Modificaciones</h2>
            <p>
              La Agencia podrá actualizar estos Términos en cualquier momento publicando la nueva
              versión en este sitio. Los cambios aplicarán a partir de su publicación.
            </p>

            <h2 className="text-xl font-extrabold text-foreground">10. Ley aplicable y jurisdicción</h2>
            <p>
              Estos Términos se rigen por las leyes de la República de Colombia. Cualquier
              controversia se someterá a los jueces civiles competentes del domicilio de la
              Agencia, salvo norma imperativa en contrario (Estatuto del Consumidor, Ley 1480 de
              2011).
            </p>

            <h2 className="text-xl font-extrabold text-foreground">11. Contacto</h2>
            <p>
              Para cualquier inquietud relacionada con estos Términos puede escribirnos al
              WhatsApp +57 320 451 5189 o por Instagram @tech.parr.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}
