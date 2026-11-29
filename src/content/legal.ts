import type { Lang } from "@/lib/i18n";

/*
 * Páginas legales (documento maestro, puntos 10.5 y 10.6).
 * Solo se incluye la introducción aprobada. Cada apartado lleva `pending`
 * con lo que debe completarse con datos reales y revisión jurídica:
 * no se inventan razones sociales, domicilios ni datos fiscales.
 */

export type LegalSection = {
  id: string;
  title: string;
  body?: string[];
  pending?: string;
};

export type LegalDocument = {
  title: string;
  eyebrow: string;
  updatedAt: string | null;
  intro: string[];
  sections: LegalSection[];
};

export const privacyPolicy: LegalDocument = {
  title: "Aviso de Privacidad",
  eyebrow: "Privacy Policy",
  updatedAt: null,
  intro: [
    "En VINK Creative Studio valoramos la privacidad de las personas que visitan nuestro sitio web y se ponen en contacto con nosotros.",
    "La información personal que nos compartas será tratada para atender tus consultas, responder solicitudes de información, elaborar cotizaciones y dar seguimiento a los proyectos que desees desarrollar con nuestro estudio.",
    "Nos comprometemos a utilizar tus datos de manera responsable, conforme a la legislación aplicable en materia de protección de datos personales.",
    "En este aviso encontrarás información sobre los datos que recopilamos, las finalidades de su tratamiento y los mecanismos disponibles para ejercer tus derechos.",
  ],
  sections: [
    {
      id: "responsable",
      title: "Responsable de los datos",
      pending: "Nombre legal del responsable, domicilio y medio de contacto.",
    },
    {
      id: "datos",
      title: "Datos recopilados",
      pending:
        "Nombre, correo, teléfono cuando se solicite, negocio e información compartida voluntariamente.",
    },
    {
      id: "finalidades",
      title: "Finalidades",
      pending:
        "Responder consultas, preparar cotizaciones y dar seguimiento a solicitudes o proyectos.",
    },
    {
      id: "proveedores",
      title: "Uso de proveedores",
      pending:
        "Herramientas externas que procesen o almacenen datos (p. ej. servicio de envío del formulario) y las condiciones aplicables.",
    },
    {
      id: "arco",
      title: "Derechos ARCO",
      pending: "Cómo solicitar acceso, rectificación, cancelación u oposición.",
    },
    {
      id: "cookies",
      title: "Cookies",
      pending: "Qué tecnologías de seguimiento utiliza el sitio y con qué finalidad.",
    },
    {
      id: "cambios",
      title: "Cambios al aviso",
      pending: "Cómo informaremos las actualizaciones del documento.",
    },
  ],
};

export const termsAndConditions: LegalDocument = {
  title: "Términos y Condiciones",
  eyebrow: "Terms & Conditions",
  updatedAt: null,
  intro: [
    "Bienvenido al sitio web de VINK Creative Studio.",
    "Este sitio tiene como finalidad presentar nuestro estudio, los servicios que ofrecemos y algunos de los proyectos que desarrollamos, así como facilitar el contacto con personas y negocios interesados en trabajar con nosotros.",
    "Al navegar por este sitio, te recomendamos consultar las condiciones de uso que se describen a continuación.",
    "Los servicios de VINK Creative Studio se desarrollan de acuerdo con las necesidades de cada cliente. Por ello, las cotizaciones, entregables, tiempos de ejecución, condiciones de pago y demás acuerdos se establecerán mediante propuestas o contratos específicos.",
    "El contenido visual, gráfico y textual publicado en este sitio está protegido por los derechos que correspondan a VINK Creative Studio o a sus respectivos titulares.",
  ],
  sections: [
    {
      id: "uso",
      title: "Uso del sitio",
      pending: "Condiciones para navegar y consultar el contenido de VINK.",
    },
    {
      id: "servicios",
      title: "Servicios",
      pending: "Información general de nuestras cuatro especialidades.",
    },
    {
      id: "cotizaciones",
      title: "Cotizaciones",
      body: ["Cada proyecto se cotiza de forma personalizada."],
    },
    {
      id: "contratacion",
      title: "Contratación",
      body: [
        "Los alcances, precios y tiempos se formalizan en una propuesta o contrato. Los Términos y Condiciones del sitio no sustituyen los contratos de prestación de servicios que acordemos con los clientes.",
      ],
    },
    {
      id: "propiedad-intelectual",
      title: "Propiedad intelectual",
      pending:
        "Protección del contenido, diseños, fotografías, videos y elementos de marca publicados.",
    },
    {
      id: "ia",
      title: "Uso de inteligencia artificial",
      pending: "Posibles condiciones y limitaciones de herramientas tecnológicas externas.",
    },
    {
      id: "enlaces",
      title: "Enlaces externos",
      pending: "Condiciones aplicables a sitios de terceros enlazados desde nuestra web.",
    },
    {
      id: "modificaciones",
      title: "Modificaciones",
      pending:
        "Posibilidad de actualizar los términos y cómo se comunicarán los cambios.",
    },
    {
      id: "contacto",
      title: "Contacto",
      body: ["Para cualquier consulta relacionada con este sitio, escríbenos a studiovink27@gmail.com."],
    },
  ],
};

/* ---- English ---- */

const privacyPolicyEn: LegalDocument = {
  title: "Privacy Notice",
  eyebrow: "Privacy Policy",
  updatedAt: null,
  intro: [
    "At VINK Creative Studio we value the privacy of the people who visit our website and get in touch with us.",
    "The personal information you share with us will be used to answer your inquiries, respond to information requests, prepare quotes and follow up on the projects you'd like to develop with our studio.",
    "We are committed to using your data responsibly, in accordance with applicable personal data protection laws.",
    "In this notice you'll find information about the data we collect, the purposes for processing it and the mechanisms available to exercise your rights.",
  ],
  sections: [
    { id: "responsable", title: "Data controller", pending: "Legal name of the controller, address and contact method." },
    { id: "datos", title: "Data collected", pending: "Name, email, phone when requested, business and information shared voluntarily." },
    { id: "finalidades", title: "Purposes", pending: "Answering inquiries, preparing quotes and following up on requests or projects." },
    { id: "proveedores", title: "Third-party providers", pending: "External tools that process or store data (e.g. the form delivery service) and the applicable terms." },
    { id: "arco", title: "ARCO rights", pending: "How to request access, rectification, cancellation or opposition." },
    { id: "cookies", title: "Cookies", pending: "Which tracking technologies the site uses and for what purpose." },
    { id: "cambios", title: "Changes to this notice", pending: "How we will communicate updates to this document." },
  ],
};

const termsAndConditionsEn: LegalDocument = {
  title: "Terms & Conditions",
  eyebrow: "Terms & Conditions",
  updatedAt: null,
  intro: [
    "Welcome to the VINK Creative Studio website.",
    "This site presents our studio, the services we offer and some of the projects we develop, and makes it easy for people and businesses interested in working with us to get in touch.",
    "While browsing this site, we recommend reviewing the terms of use described below.",
    "VINK Creative Studio's services are developed according to each client's needs. Quotes, deliverables, timelines, payment terms and other agreements are set out in specific proposals or contracts.",
    "The visual, graphic and written content published on this site is protected by the rights belonging to VINK Creative Studio or their respective owners.",
  ],
  sections: [
    { id: "uso", title: "Use of the site", pending: "Conditions for browsing and viewing VINK's content." },
    { id: "servicios", title: "Services", pending: "General information about our four specialties." },
    { id: "cotizaciones", title: "Quotes", body: ["Every project is quoted individually."] },
    {
      id: "contratacion",
      title: "Hiring",
      body: [
        "Scope, prices and timelines are formalized in a proposal or contract. These Terms & Conditions do not replace the service agreements we sign with clients.",
      ],
    },
    { id: "propiedad-intelectual", title: "Intellectual property", pending: "Protection of the published content, designs, photos, videos and brand elements." },
    { id: "ia", title: "Use of artificial intelligence", pending: "Possible conditions and limitations of external technology tools." },
    { id: "enlaces", title: "External links", pending: "Terms applicable to third-party sites linked from our website." },
    { id: "modificaciones", title: "Changes", pending: "Possibility of updating these terms and how changes will be communicated." },
    { id: "contacto", title: "Contact", body: ["For any questions about this site, write to us at studiovink27@gmail.com."] },
  ],
};

export const getPrivacyPolicy = (lang: Lang) => (lang === "en" ? privacyPolicyEn : privacyPolicy);
export const getTerms = (lang: Lang) => (lang === "en" ? termsAndConditionsEn : termsAndConditions);
