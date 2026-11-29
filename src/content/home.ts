import type { Lang } from "@/lib/i18n";

/*
 * Textos de la página de inicio (español del documento maestro + inglés).
 * La versión en inglés debe tener exactamente la misma forma.
 */

const es = {
  hero: {
    statement: "Ideas humanas. Posibilidades extraordinarias.",
    sub: "Creatividad, estrategia, diseño y tecnología para marcas que quieren ir más allá.",
    title: "VINK Creative Studio",
  },
  about: {
    label: "About Us",
    lead: "Somos Pau y Dany,",
    statement:
      "las personas detrás de VINK Creative Studio, un estudio creativo y digital donde las ideas se transforman en experiencias visuales.",
    body: [
      "Combinamos creatividad, estrategia, diseño, producción audiovisual e inteligencia artificial para ayudar a marcas y negocios a comunicar de una manera diferente.",
      "Creemos que las mejores ideas necesitan algo humano detrás: personas que escuchen, imaginen y entiendan lo que hace única a cada marca.",
    ],
    closing: "Tú imagínalo. Nosotros encontramos cómo hacerlo realidad.",
    differentiators: [
      { n: "01", title: "Creatividad con un toque humano", text: "Escuchamos tus ideas y te involucramos en el proceso creativo." },
      { n: "02", title: "IA de alto nivel con dirección", text: "Tecnología dirigida con creatividad, intención y estrategia." },
      { n: "03", title: "Diseño con intención estratégica", text: "Cada decisión visual tiene un propósito para tu negocio." },
      { n: "04", title: "Ideas sin formatos preestablecidos", text: "Adaptamos herramientas y soluciones a cada proyecto." },
    ],
  },
  meetFounders: {
    label: "Meet the Founders",
    title: "Dos mentes. Una misma visión.",
    intro:
      "Somos Pau y Dany, las personas detrás de VINK Creative Studio. Combinamos creatividad, estrategia y tecnología para transformar ideas en proyectos con personalidad, intención y una identidad propia.",
    together: "founders.together" as const,
    people: [
      {
        name: "Pau",
        role: "Co-Founder & Creative Director",
        image: "founders.pau" as const,
        bio: [
          "Pau es la mente creativa detrás de VINK. Le apasiona transformar ideas en conceptos visuales, explorar nuevas tendencias y encontrar formas diferentes de contar la historia de cada marca.",
          "Desde la dirección creativa hasta la producción de contenido, busca que cada proyecto tenga una identidad auténtica, cuidando tanto la estética como los pequeños detalles que hacen la diferencia.",
        ],
      },
      {
        name: "Dany",
        role: "Co-Founder & Digital Strategist",
        image: "founders.dany" as const,
        bio: [
          "Dany aporta la visión estratégica que conecta las ideas con los objetivos de cada marca. Le gusta entender los negocios, identificar oportunidades y desarrollar soluciones digitales que tengan sentido para cada proyecto.",
          "En VINK se enfoca en la estrategia, la planificación y el desarrollo de experiencias digitales, buscando que la creatividad también genere valor.",
        ],
      },
    ],
    closingTitle: "Different minds. Shared vision.",
    closing:
      "Tenemos formas diferentes de pensar, pero compartimos una misma idea: crear proyectos que combinen creatividad, estrategia y tecnología sin perder el lado humano.",
  },
  philosophy: {
    label: "Our Philosophy",
    lead: "La creatividad no tiene límites.",
    rest: "La tecnología abre posibilidades.",
    sub: "Para nosotros, la IA no es la creatividad. Es una herramienta que nos permite llevarla más lejos.",
    pillars: [
      { n: "01", title: "Human Creativity", subtitle: "Ideas que nacen de personas", text: "No buscamos reemplazar la creatividad humana con tecnología, sino potenciarla." },
      { n: "02", title: "Creative Technology", subtitle: "Innovación con calidad", text: "Cada resultado pasa por un proceso de dirección creativa y revisión." },
      { n: "03", title: "Strategic Thinking", subtitle: "Creatividad con propósito", text: "La estética atrae la atención. La estrategia le da dirección." },
      { n: "04", title: "Real Connection", subtitle: "Marcas que conectan", text: "Experiencias que generan interés, confianza y conexiones reales." },
    ],
    process: {
      label: "How we work",
      title: "Cómo llevamos una idea a la realidad",
      note: "No todos los proyectos necesitan un proceso tan extenso: la metodología se adapta a cada servicio.",
      steps: [
        { title: "Discover", subtitle: "Conocemos tu marca", text: "Escuchamos tus ideas, conocemos tu negocio y entendemos qué necesitas lograr." },
        { title: "Imagine", subtitle: "Desarrollamos el concepto", text: "Propuesta creativa, referencias visuales, mensajes, estilo y dirección estratégica." },
        { title: "Create", subtitle: "Hacemos que suceda", text: "Elegimos las herramientas: producción tradicional, IA, diseño o desarrollo digital." },
        { title: "Refine", subtitle: "Cuidamos cada detalle", text: "Revisamos, ajustamos y verificamos la coherencia con la identidad de la marca." },
        { title: "Launch", subtitle: "Llevamos la idea al mundo", text: "Entregamos o implementamos la solución, lista para los canales definidos." },
      ],
    },
  },
  transformation: {
    label: "La idea · La visión",
    title: "De una foto sencilla a una campaña.",
    text: "Una fotografía real de producto y su transformación en una producción comercial con dirección de arte e IA, manteniendo la identidad del producto.",
    before: "La idea inicial",
    after: "La visión creativa",
  },
  services: {
    label: "Services",
    title: "¿Qué podemos crear?",
    aside: "— Una idea puede convertirse en mucho más de lo que imaginas.",
  },
  work: {
    label: "Our Work",
    title: "Ideas que toman forma.",
    lead: "Diferentes marcas. Diferentes ideas. Hechas con Vink.",
    empty: "Estamos preparando la selección de proyectos. Muy pronto podrás explorar nuestras producciones aquí.",
    cta: "¿Tu marca podría ser nuestro próximo proyecto?",
    viewAll: "Ver todos los proyectos",
    soon: "Próximamente",
  },
  contact: {
    label: "Let's work together",
    title: ["Have an idea?", "Let's make it happen."],
    intro:
      "Las mejores ideas empiezan con una conversación. Ya sea que tengas un proyecto definido o apenas estés imaginando lo que tu marca podría llegar a ser, nos encantaría escucharte.",
    formTitle: "Tell us about your project.",
    direct: "¿Prefieres hablar directamente? También puedes escribirnos por WhatsApp o correo electrónico.",
    whatsappMessage: (name: string) => `Hola ${name}, tengo una idea para mi marca.`,
    next: "¿Qué sucede después?",
    closing: "Your next big idea starts here.",
    steps: [
      { n: "01", title: "Tell us", text: "Comparte qué necesitas, qué te gustaría crear o qué buscas mejorar." },
      { n: "02", title: "Let's talk", text: "Revisamos tu solicitud y, si es necesario, conversamos para entenderla mejor." },
      { n: "03", title: "The proposal", text: "Preparamos una cotización personalizada con alcance, entregables y condiciones." },
      { n: "04", title: "Let's create", text: "Aprobada la propuesta, organizamos los siguientes pasos y empezamos." },
    ],
  },
};

type Home = typeof es;

const en: Home = {
  hero: {
    statement: "Human ideas. Extraordinary possibilities.",
    sub: "Creativity, strategy, design and technology for brands that want to go further.",
    title: "VINK Creative Studio",
  },
  about: {
    label: "About Us",
    lead: "We are Pau and Dany,",
    statement:
      "the people behind VINK Creative Studio, a creative and digital studio where ideas become visual experiences.",
    body: [
      "We combine creativity, strategy, design, audiovisual production and artificial intelligence to help brands and businesses communicate differently.",
      "We believe the best ideas need something human behind them: people who listen, imagine and understand what makes each brand unique.",
    ],
    closing: "You imagine it. We find the way to make it real.",
    differentiators: [
      { n: "01", title: "Creativity with a human touch", text: "We listen to your ideas and involve you in the creative process." },
      { n: "02", title: "High-end AI, with direction", text: "Technology guided by creativity, intention and strategy." },
      { n: "03", title: "Design with strategic intent", text: "Every visual decision has a purpose for your business." },
      { n: "04", title: "Ideas without preset formats", text: "We adapt tools and solutions to each project." },
    ],
  },
  meetFounders: {
    label: "Meet the Founders",
    title: "Two minds. One shared vision.",
    intro:
      "We are Pau and Dany, the people behind VINK Creative Studio. We combine creativity, strategy and technology to turn ideas into projects with personality, intention and an identity of their own.",
    together: "founders.together",
    people: [
      {
        name: "Pau",
        role: "Co-Founder & Creative Director",
        image: "founders.pau",
        bio: [
          "Pau is the creative mind behind VINK, passionate about turning ideas into visual concepts, exploring new trends and finding different ways to tell each brand's story.",
          "From creative direction to content production, Pau makes sure every project has an authentic identity, caring for both the aesthetics and the small details that make the difference.",
        ],
      },
      {
        name: "Dany",
        role: "Co-Founder & Digital Strategist",
        image: "founders.dany",
        bio: [
          "Dany brings the strategic vision that connects ideas with each brand's goals, enjoying understanding businesses, spotting opportunities and building digital solutions that make sense for every project.",
          "At VINK, Dany focuses on strategy, planning and the development of digital experiences, so that creativity also creates value.",
        ],
      },
    ],
    closingTitle: "Different minds. Shared vision.",
    closing:
      "We think differently, but we share one idea: creating projects that combine creativity, strategy and technology without losing the human side.",
  },
  philosophy: {
    label: "Our Philosophy",
    lead: "Creativity has no limits.",
    rest: "Technology opens possibilities.",
    sub: "For us, AI is not the creativity. It's a tool that lets us take it further.",
    pillars: [
      { n: "01", title: "Human Creativity", subtitle: "Ideas born from people", text: "We don't want to replace human creativity with technology, but to amplify it." },
      { n: "02", title: "Creative Technology", subtitle: "Innovation with quality", text: "Every result goes through creative direction and review." },
      { n: "03", title: "Strategic Thinking", subtitle: "Creativity with purpose", text: "Aesthetics get attention. Strategy gives it direction." },
      { n: "04", title: "Real Connection", subtitle: "Brands that connect", text: "Experiences that build interest, trust and real connections." },
    ],
    process: {
      label: "How we work",
      title: "How we bring an idea to life",
      note: "Not every project needs such an extensive process: the method adapts to each service.",
      steps: [
        { title: "Discover", subtitle: "We get to know your brand", text: "We listen to your ideas, learn about your business and understand what you need to achieve." },
        { title: "Imagine", subtitle: "We develop the concept", text: "Creative proposal, visual references, messaging, style and strategic direction." },
        { title: "Create", subtitle: "We make it happen", text: "We choose the tools: traditional production, AI, design or digital development." },
        { title: "Refine", subtitle: "We care for every detail", text: "We review, adjust and check consistency with the brand's identity." },
        { title: "Launch", subtitle: "We take the idea to the world", text: "We deliver or implement the solution, ready for the agreed channels." },
      ],
    },
  },
  transformation: {
    label: "The idea · The vision",
    title: "From a simple photo to a campaign.",
    text: "A real product photo and its transformation into a commercial production with art direction and AI, keeping the product's identity intact.",
    before: "The starting idea",
    after: "The creative vision",
  },
  services: {
    label: "Services",
    title: "What can we create?",
    aside: "— One idea can become much more than you imagine.",
  },
  work: {
    label: "Our Work",
    title: "Ideas that take shape.",
    lead: "Different brands. Different ideas. Made with Vink.",
    empty: "We're curating our selection of projects. Very soon you'll be able to explore our work here.",
    cta: "Could your brand be our next project?",
    viewAll: "View all work",
    soon: "Coming soon",
  },
  contact: {
    label: "Let's work together",
    title: ["Have an idea?", "Let's make it happen."],
    intro:
      "The best ideas start with a conversation. Whether you have a defined project or you're just imagining what your brand could become, we'd love to hear from you.",
    formTitle: "Tell us about your project.",
    direct: "Prefer to talk directly? You can also reach us on WhatsApp or by email.",
    whatsappMessage: (name: string) => `Hi ${name}, I have an idea for my brand.`,
    next: "What happens next?",
    closing: "Your next big idea starts here.",
    steps: [
      { n: "01", title: "Tell us", text: "Share what you need, what you'd like to create or what you want to improve." },
      { n: "02", title: "Let's talk", text: "We review your request and, if needed, talk it through to understand it better." },
      { n: "03", title: "The proposal", text: "We prepare a custom quote with scope, deliverables and terms." },
      { n: "04", title: "Let's create", text: "Once the proposal is approved, we plan the next steps and get started." },
    ],
  },
};

export const homeContent = (lang: Lang): Home => (lang === "en" ? en : es);
