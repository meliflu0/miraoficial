import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/privacidad")({
  head: () => ({
    meta: [
      { title: "Política de Privacidad | Mira Design & Automation" },
      {
        name: "description",
        content:
          "Política de tratamiento de datos personales de Mira Design & Automation conforme a la Ley 1581 de 2012 y el Decreto 1377 de 2013 de Colombia.",
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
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
          <h1 className="h2 mt-4">Política de Tratamiento de Datos Personales</h1>
          <p className="mt-4 text-sm text-muted-foreground">
            Última actualización: 11 de junio de 2026
          </p>

          <section className="mt-10 space-y-6 text-foreground/80">
            <p>
              En cumplimiento de la <strong>Ley 1581 de 2012</strong>, el{" "}
              <strong>Decreto 1377 de 2013</strong> y demás normas concordantes de la República de
              Colombia, <strong>Mira Design & Automation</strong> (en adelante, "la Agencia"),
              operada por Erik Santiago Parra Perez, con domicilio en el departamento del Meta,
              Colombia, adopta la presente Política para el Tratamiento de Datos Personales.
            </p>

            <h2 className="text-xl font-extrabold text-foreground">1. Responsable del tratamiento</h2>
            <p>
              Mira Design & Automation — Erik Santiago Parra Perez. <br />
              WhatsApp: +57 320 451 5189 · Instagram: @tech.parr · Meta, Colombia.
            </p>

            <h2 className="text-xl font-extrabold text-foreground">2. Datos que recolectamos</h2>
            <p>
              Recolectamos los siguientes datos personales cuando el titular los suministra
              voluntariamente a través de formularios, WhatsApp, correo electrónico o redes
              sociales: nombre completo, nombre del negocio, teléfono, correo electrónico,
              servicio de interés y mensaje libre.
            </p>

            <h2 className="text-xl font-extrabold text-foreground">3. Finalidad del tratamiento</h2>
            <p>Los datos personales serán tratados con las siguientes finalidades:</p>
            <ul className="list-disc pl-6">
              <li>Contactar al titular para responder solicitudes de información o cotización.</li>
              <li>Prestar los servicios contratados y dar seguimiento comercial.</li>
              <li>Enviar comunicaciones relacionadas con proyectos en curso.</li>
              <li>Cumplir obligaciones legales, contables y tributarias.</li>
              <li>
                Eventualmente, remitir información comercial sobre nuevos servicios, previa
                autorización del titular.
              </li>
            </ul>

            <h2 className="text-xl font-extrabold text-foreground">4. Derechos del titular</h2>
            <p>De acuerdo con el artículo 8 de la Ley 1581 de 2012, el titular tiene derecho a:</p>
            <ul className="list-disc pl-6">
              <li>Conocer, actualizar y rectificar sus datos personales.</li>
              <li>Solicitar prueba de la autorización otorgada.</li>
              <li>Ser informado sobre el uso dado a sus datos.</li>
              <li>
                Presentar quejas ante la Superintendencia de Industria y Comercio (SIC) por
                infracciones.
              </li>
              <li>Revocar la autorización y/o solicitar la supresión del dato.</li>
              <li>Acceder de forma gratuita a sus datos personales.</li>
            </ul>

            <h2 className="text-xl font-extrabold text-foreground">5. Autorización</h2>
            <p>
              Al enviar un formulario, escribir por WhatsApp o suministrar sus datos por cualquier
              medio, el titular autoriza expresamente a la Agencia para tratar sus datos
              personales conforme a esta Política.
            </p>

            <h2 className="text-xl font-extrabold text-foreground">6. Mecanismos para ejercer derechos</h2>
            <p>
              El titular podrá ejercer sus derechos enviando una solicitud al WhatsApp{" "}
              <strong>+57 320 451 5189</strong> o por Instagram <strong>@tech.parr</strong>,
              indicando claramente la solicitud (acceso, actualización, rectificación, supresión o
              revocación).
            </p>

            <h2 className="text-xl font-extrabold text-foreground">7. Seguridad de la información</h2>
            <p>
              La Agencia adopta medidas técnicas, humanas y administrativas razonables para
              proteger los datos personales y evitar su adulteración, pérdida, consulta o uso no
              autorizado.
            </p>

            <h2 className="text-xl font-extrabold text-foreground">8. Conservación</h2>
            <p>
              Los datos serán conservados durante el tiempo necesario para cumplir las finalidades
              descritas y las obligaciones legales aplicables.
            </p>

            <h2 className="text-xl font-extrabold text-foreground">9. Transferencia y transmisión</h2>
            <p>
              Los datos no serán compartidos con terceros, salvo proveedores de servicios
              estrictamente necesarios para la operación (hosting, herramientas de comunicación) o
              cuando exista obligación legal.
            </p>

            <h2 className="text-xl font-extrabold text-foreground">10. Vigencia</h2>
            <p>
              La presente Política rige a partir de su publicación. La base de datos tendrá
              vigencia mientras se mantenga la finalidad del tratamiento.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}
