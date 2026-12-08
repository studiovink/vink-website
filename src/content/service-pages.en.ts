import type { ServicePage } from "./service-pages";

/* English version of the four specialties. Same shape as service-pages.ts. */
export const servicePagesEn: ServicePage[] = [
  {
    slug: "creative-studio",
    name: "VINK Creative Studio",
    short: "Creative Studio",
    eyebrow: "Creative Production · AI Visuals · Commercial Content",
    headline: "Imagine something extraordinary. We'll find the way to create it.",
    intro: [
      "We turn ideas into visual productions that go beyond the conventional.",
      "We combine creative direction, audiovisual production and advanced artificial intelligence to create commercial photography, cinematic videos and visual campaigns that reflect the essence of each brand.",
    ],
    heroMedia: "service-hero.creative-studio",
    whatIs: {
      title: "What is VINK Creative Studio?",
      statement:
        "It's not just about generating images or videos. Every project starts from a concept, a strategy and a creative vision.",
      text: [
        "It's our specialty dedicated to creating visual and audiovisual content for brands, businesses, products and advertising campaigns.",
        "We can start from a real product photo, a written idea, a campaign concept or existing footage to develop new visual proposals. Our approach isn't about producing content automatically, but about building a creative vision and choosing the right techniques to bring it to life.",
      ],
    },
    offeringsTitle: "What we can create",
    offerings: [
      {
        title: "AI Product Photography",
        subtitle: "Virtual photoshoots",
        text: "Commercial product photography with artificial intelligence, caring for lighting, composition, set design and each brand's aesthetic. We can work from real photos of your products to create different settings, backgrounds and visual concepts.",
        includes: [
          "Creative concept and visual references",
          "Digital sets and compositions",
          "AI-assisted commercial photography",
          "Lighting, color and art direction adjustments",
          "Final retouching and editing",
          "Formats for social, advertising or websites",
        ],
        note: "We make sure your products' features, labels, colors and details are not altered: product fidelity is part of our quality criteria.",
      },
      {
        title: "AI Commercial Films",
        subtitle: "Cinematic commercials",
        text: "Advertising videos with cinematic direction and AI tools. We don't stop at videos where an image simply moves: we build sequences with intention, rhythm and coherence between scenes.",
        includes: [
          "Creative concept and goal of the commercial",
          "Visual script or storyboard",
          "Art direction and cinematic references",
          "AI scene generation and production",
          "Editing, assembly and transitions",
          "Sound design, music and effects depending on scope",
          "Color grading and delivery in agreed formats",
        ],
        note: "Length, complexity, number of scenes and level of post-production are defined for each project.",
      },
      {
        title: "Hybrid Production",
        subtitle: "Hybrid production",
        text: "Content that combines real footage with artificial intelligence and digital effects: the authenticity of real content plus the visual possibilities of technology.",
        includes: [
          "Real videos with digitally generated effects and settings",
          "Creative transitions between scenes",
          "Set and background extensions",
          "Animated visual elements",
          "Campaigns that blend human talent, real products and AI",
        ],
        note: "Scope depends on the quality of the original footage and the technical feasibility of each effect. When a person's image is used, the corresponding releases are required.",
      },
      {
        title: "Creative Campaigns",
        subtitle: "Visual campaigns",
        text: "Visual concepts for launches, advertising and brand communication. We build one concept that carries across different materials and channels, with a consistent visual identity.",
        includes: [
          "Concept and creative direction",
          "Moodboard and visual line",
          "Image and video production",
          "Adaptations to different formats",
          "Pieces for advertising campaigns",
          "Visual consistency across all materials",
        ],
        note: "The number of pieces and media usage are set in the proposal.",
      },
      {
        title: "On-Location Photo & Video",
        subtitle: "On-site audiovisual production",
        text: "Photography, video and drone aerials at your facilities or agreed locations, to show your spaces, products, processes and experiences authentically.",
        includes: [
          "Photography of businesses, facilities, products and spaces",
          "Promotional and corporate videos",
          "Reels and audiovisual content for brands",
          "Filming of processes, services and experiences",
          "Drone aerial shots",
          "Photo and video editing and post-production",
        ],
        note: "We don't shoot in a physical photo studio. Drone shots depend on weather, safety and applicable permits.",
      },
    ],
    demo: "creative",
    needs: {
      title: "What can you hire it for?",
      rows: [
        { need: "I want more professional images of my products.", solution: "AI commercial photoshoot or on-location photography." },
        { need: "I'm launching a product or a collection.", solution: "Visual campaign with photography and an ad video." },
        { need: "I want a different kind of commercial for my brand.", solution: "Cinematic AI production." },
        { need: "I already have videos, but I want them to be more creative.", solution: "Advanced editing and hybrid production." },
        { need: "I need to show my business or facilities.", solution: "On-site photo and video, with optional drone shots." },
        { need: "I want aerial shots of my business, property or project.", solution: "Drone filming, subject to conditions and permits." },
        { need: "I have a visual idea, but I don't know how to produce it.", solution: "Concept development and a custom creative proposal." },
      ],
    },
    process: {
      title: "Our production process",
      steps: [
        { title: "Creative brief", text: "We learn about the product, the brand, the goal of the production and your references." },
        { title: "Concept & art direction", text: "We define the visual style, narrative, scenes and resources needed." },
        { title: "Production", text: "We create the material with AI, on-location shoots or a combination of techniques." },
        { title: "Post-production", text: "Editing, compositing, color, sound and the adjustments each project needs." },
        { title: "Final delivery", text: "Materials in the agreed formats and specs, ready to use." },
      ],
    },
    notes: [
      "AI production: virtual photoshoots, cinematic commercials and conceptual settings.",
      "On-site production: photo, video and drone at real locations, no studio sessions.",
      "Hybrid production: real footage combined with AI and digital effects.",
    ],
    closing: {
      title: "Every idea deserves its own production.",
      text: "You can hire a specific production or develop a fully custom campaign. We choose the right tools and techniques to turn your vision into a quality visual proposal.",
      tagline: "You imagine it. We find the way to make it real.",
    },
    primaryCta: "Quote a production",
    secondaryCta: { label: "See our projects", href: "/work?category=creative-studio" },
    metaDescription:
      "AI commercial photography, cinematic commercials, hybrid production, visual campaigns and on-location production with drone.",
  },
  {
    slug: "branding",
    name: "VINK Branding",
    short: "Branding",
    eyebrow: "Brand Identity · Brand Applications",
    headline: "Your brand is much more than a logo.",
    intro: [
      "We create visual identities that reflect each business's personality and help it stand out.",
      "From designing your identity to applying it across formats, we make sure every element keeps a professional, consistent image.",
    ],
    heroMedia: "service-hero.branding",
    whatIs: {
      title: "What is VINK Branding?",
      statement: "We create your brand's visual identity and take it to the formats where you need it.",
      text: [
        "It's our specialty focused on creating and developing visual identities for businesses, startups and personal brands.",
        "We combine creativity, design and an understanding of each brand's personality to build an identity that is recognizable and can be applied consistently.",
      ],
    },
    offeringsTitle: "Our services",
    offerings: [
      {
        title: "Brand Identity",
        subtitle: "Visual identity",
        text: "We create the identity that represents your brand. We design the visual elements that give a business personality and coherence, from its logo to the colors, typefaces and graphic resources that identify it.",
        includes: ["Logo", "Secondary versions", "Color palette", "Typography", "Moodboard", "Brand guidelines"],
      },
      {
        title: "Brand Applications",
        subtitle: "Brand applications",
        text: "We take your identity to different formats. We adapt your brand's image to physical and digital materials so it stays professional and consistent at every touchpoint.",
        includes: ["Business cards", "Labels", "Packaging", "Menus", "Catalogs", "Stationery", "Social media templates"],
        note: "Applications are quoted according to each business's needs.",
      },
    ],
    demo: "branding",
    closing: {
      title: "Let's give your brand an identity of its own.",
      text: "We build your business's visual identity and apply it to the materials you really need.",
      tagline: "Think with Vink.",
    },
    primaryCta: "Create my brand",
    metaDescription:
      "Visual identity (logo, colors, typography, guidelines) and brand applications for businesses, startups and personal brands.",
  },
  {
    slug: "web-studio",
    name: "VINK Web Studio",
    short: "Web Studio",
    eyebrow: "Landing Pages · Websites · Digital Catalogs",
    headline: "Your brand deserves a digital space that lives up to it.",
    intro: [
      "We design and build websites that combine creativity, design and functionality so your business has a professional digital presence.",
      "Every project is made to reflect your brand's identity, make navigation easy and help visitors find what they need.",
    ],
    heroMedia: "service-hero.web-studio",
    whatIs: {
      title: "What is VINK Web Studio?",
      statement: "A website is much more than a place on the internet: it's a tool to present, communicate and connect.",
      text: [
        "It's our specialty focused on designing and building custom websites for brands, companies and entrepreneurs, adapted to every device.",
        "We don't use generic designs. Every project starts by understanding what the brand needs to say and what we want visitors to do when they arrive.",
      ],
    },
    offeringsTitle: "What we can create",
    offerings: [
      {
        title: "Landing Pages",
        subtitle: "One page, one goal",
        text: "A page focused on a single thing: presenting a product, service, promotion or campaign and getting visitors to take one specific action, like messaging you on WhatsApp or filling out a form. Ideal for launches and social ads. For example, a clinic presenting a treatment and booking appointments via WhatsApp.",
        includes: [
          "Custom design",
          "Product or service presentation",
          "Information sections",
          "Contact buttons",
          "Contact form",
          "Responsive design for phones and computers",
        ],
      },
      {
        title: "Business Websites",
        subtitle: "Your business's complete site",
        text: "Your brand's official site, with several sections: home, about, services, gallery, FAQ and contact. It helps people find you, get to know you and trust you. Ideal for companies, clinics, restaurants and creative studios.",
        includes: [
          "Home page",
          "About us",
          "Services",
          "Image or project galleries",
          "FAQs",
          "Contact information",
          "WhatsApp and social media integration",
          "Responsive design for every device",
        ],
      },
      {
        title: "Digital Catalogs",
        subtitle: "Your products, no online store needed",
        text: "A page that shows your products by category, with photos, descriptions and, if you want, prices. Customers choose and message you on WhatsApp to order or ask, with no cart or online payments. For example, a jewelry brand presenting its collections.",
        includes: [
          "Product categories",
          "Photos and descriptions",
          "Prices, when needed",
          "Product pages",
          "WhatsApp inquiry buttons",
          "Mobile-friendly design",
        ],
        note: "Payment systems, automated inventory and e-commerce features are not included by default.",
      },
    ],
    demo: "web",
    needs: {
      title: "What does your business need?",
      rows: [
        { need: "I want to promote a specific service or product.", solution: "Landing Page" },
        { need: "My business needs a professional website.", solution: "Business Website" },
        { need: "I want to show my products without setting up an online store.", solution: "Digital Catalog" },
        { need: "My current website needs a refresh.", solution: "Redesign within the matching web service" },
      ],
    },
    process: {
      title: "Our web development process",
      steps: [
        { title: "Discover", text: "We understand your business, goals and what your site needs." },
        { title: "Structure", text: "We define the sections, navigation and the information we'll present." },
        { title: "Design", text: "We create a visual proposal aligned with your brand identity." },
        { title: "Develop", text: "We build a functional site that adapts to every device." },
        { title: "Launch", text: "We test everything and get the site ready for launch." },
      ],
      note: "Domain, hosting, maintenance and third-party service costs are clarified in each proposal.",
    },
    notes: [
      "It pairs with VINK Branding and VINK Creative Studio when your site needs a visual identity, photos or videos.",
    ],
    closing: {
      title: "Design that looks good and works even better.",
      text: "We don't believe in generic websites. From a landing page to a full website or a digital catalog, we find the best way to take your business online.",
      tagline: "Let's make your brand stand out online too.",
    },
    primaryCta: "Build my website",
    secondaryCta: { label: "Explore websites", href: "/work?category=web-studio" },
    metaDescription:
      "Landing pages, business websites and digital catalogs with custom, responsive design for any device.",
  },
  {
    slug: "social-content",
    name: "VINK Social & Content",
    short: "Social & Content",
    eyebrow: "Social Media Management · Content Creation · Digital Presence",
    headline: "It's not about posting more. It's about communicating better.",
    intro: [
      "We create and manage social media content that combines creativity, strategy and a coherent visual identity.",
      "We don't work with preset post packages, but with monthly proposals designed around each business's needs and goals.",
    ],
    heroMedia: "service-hero.social-content",
    whatIs: {
      title: "What is VINK Social & Content?",
      statement: "What matters isn't how much we post, but what we're saying and why.",
      text: [
        "It's our specialty focused on strategy, content creation and monthly social media management for brands, businesses and professionals.",
        "We combine strategic planning, creative direction, graphic design, audiovisual production and technology to create content that connects with people.",
      ],
    },
    offeringsTitle: "What we do for your brand",
    offerings: [
      {
        title: "Content Strategy",
        subtitle: "Content strategy",
        text: "We analyze your brand, audience and goals to define what to say, how to say it and which formats to use, with a monthly plan that gives every post a direction.",
      },
      {
        title: "Content Creation",
        subtitle: "Content creation",
        text: "We design posts, carousels, reels and other formats that reflect your brand's personality, caring for both the aesthetics and the message.",
      },
      {
        title: "Photo & Video Content",
        subtitle: "Audiovisual production",
        text: "Photos and footage at your business or agreed locations. We also add AI-created visuals when they bring value to the content.",
      },
      {
        title: "Copywriting & Publishing",
        subtitle: "Copy and publishing",
        text: "We write the copy for each piece and take care of organizing, scheduling and publishing the approved content on the agreed platforms.",
      },
      {
        title: "Performance & Optimization",
        subtitle: "Analysis and improvement",
        text: "We review content performance to understand what resonates with your audience and guide the strategy for the following months.",
      },
    ],
    demo: "social",
    approach: {
      eyebrow: "Our approach",
      title: "Your brand. Your story. Your strategy.",
      text: [
        "We don't believe in one-size-fits-all formulas. Some brands need to tell stories, others to educate their audience and others to show their products more creatively.",
        "That's why we design a monthly strategy around what each business really needs, prioritizing quality, creativity and the intention behind every piece.",
      ],
      aspects: [
        { title: "Your brand", text: "What you do, what sets you apart and how you want to communicate." },
        { title: "Your goals", text: "What you want to achieve with your social media presence." },
        { title: "Your audience", text: "Who you want to reach and what content is relevant to them." },
        { title: "Your needs", text: "The formats, production and support your business requires." },
      ],
      note: "Although we don't post fixed quantities, every proposal clearly sets out the work, deliverables and scope of the service.",
    },
    needs: {
      title: "Who is it for?",
      rows: [
        { need: "Having a more professional digital presence.", solution: "Create a coherent visual and communication line." },
        { need: "Stop improvising posts.", solution: "Plan content with clear goals." },
        { need: "Showing products or services attractively.", solution: "Create creative visual and audiovisual content." },
        { need: "Keeping social media active without doing it all.", solution: "Manage monthly creation and publishing." },
        { need: "Connecting better with their audience.", solution: "Create messages and formats relevant to their public." },
        { need: "Improving their communication over time.", solution: "Review results and adjust the strategy." },
      ],
    },
    process: {
      title: "How do we work each month?",
      steps: [
        { title: "Discover", text: "We understand your business, goals, audience and communication needs." },
        { title: "Strategize", text: "We define the month's topics, formats and creative approach." },
        { title: "Create", text: "We design, shoot and edit the agreed pieces, each with a purpose." },
        { title: "Review", text: "We present the content for approval and make the planned adjustments." },
        { title: "Publish", text: "We organize and publish the content following the approved calendar." },
        { title: "Analyze", text: "We review results to guide next month's decisions." },
      ],
    },
    addOn: {
      eyebrow: "Add-on service",
      title: "Digital advertising",
      text: [
        "Want to boost your brand with advertising? Complement your content strategy with campaigns on Meta Ads (Facebook and Instagram), TikTok Ads and Google Ads.",
        "We plan, set up and manage the campaigns according to your goals and budget: objectives, audience targeting, setup, ad preparation, tracking and optimization.",
      ],
      tags: ["Meta Ads", "TikTok Ads", "Google Ads", "Custom quote", "Separate ad budget"],
    },
    closing: {
      title: "Less content out of obligation. More content with purpose.",
      text: "Let's give your brand something to say and an amazing way to say it. Tell us about your business and we'll create a proposal for you.",
      tagline: "Think with Vink.",
    },
    primaryCta: "Let's talk about your brand",
    metaDescription:
      "Strategy, content creation and monthly social media management with custom proposals. Meta, TikTok and Google Ads as an add-on service.",
  },
];
