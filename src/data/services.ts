export type ServiceCaseStudy = {
  name: string;
  summary: string;
  image: string;
  imageAlt: string;
  /** Slug of a matching case study under /work/$slug. */
  caseStudySlug?: string;
  /** External project URL, used when the card links to a live site. */
  href?: string;
  external?: boolean;
};

export type ServicePageContent = {
  slug: string;
  label: string;
  title: string;
  description: string;
  intro: string;
  offerings: { title: string; description: string }[];
  caseStudies: ServiceCaseStudy[];
  process: string[];
  cta: string;
};

export const SERVICE_PAGES: ServicePageContent[] = [
  {
    slug: "brand-identity-design",
    label: "Brand identity",
    title: "Brand Identity Design in Lagos, Nigeria (and Everywhere Else)",
    description:
      "Brand identity design for companies that need a complete, scalable visual system—not just a logo. Based in Lagos, Nigeria and working everywhere.",
    intro:
      "Brand identities for companies that need to be taken seriously the moment someone sees them.",
    offerings: [
      {
        title: "Logo and visual identity systems",
        description:
          "A primary mark, logo variations, an icon or submark, and the construction logic behind all of them, built to work at any size from a favicon to a billboard.",
      },
      {
        title: "Color, typography, and pattern",
        description:
          "A full palette with defined use cases, a type system for headings and body content, and, where it fits the brand, a supporting pattern or texture that extends the identity beyond the logo itself.",
      },
      {
        title: "Brand voice and tone",
        description:
          "How the brand sounds in writing, not just how it looks. This gets documented, not left to guesswork on the next piece of content someone writes.",
      },
      {
        title: "Real-world application",
        description:
          "Social templates, marketing materials, apparel and merchandise mockups, packaging where relevant, anything the brand needs to show up on outside of a screen.",
      },
    ],
    caseStudies: [
      {
        name: "Moon Republic Academy",
        summary: "A Web3 education brand built to escape the neon-gradient crypto look.",
        image: "/images/work-moon-republic-brand.webp",
        imageAlt: "Moon Republic crescent mark and wordmark on a cobalt blue crescent pattern",
        caseStudySlug: "moon-republic",
      },
      {
        name: "Zamack Consults",
        summary: "A legal services identity built on clarity, authority and trust.",
        image: "/images/work-zamack.webp",
        imageAlt: "Zamack Consults purple glass starburst emblem on a pale background",
        caseStudySlug: "zamack-consults",
      },
    ],
    process: [
      "Brand work starts with understanding the business before a single visual decision gets made. What does this company actually do, who are they trying to reach, and what does ‘trustworthy’ or ‘premium’ or ‘approachable’ actually mean for this specific brand, not brands in general.",
      "From there, the visual system gets built to hold up everywhere it needs to show up, tested against real applications, not just a single polished presentation board.",
    ],
    cta: "Start your brand project",
  },
  {
    slug: "website-design",
    label: "Website",
    title: "Website Design and Development with Framer, Webflow, and WordPress",
    description:
      "Website design and development with Framer, Webflow, and WordPress—built to look right, load fast, rank, and stay easy to manage.",
    intro:
      "A website is the first impression most people will ever have of your business — the technical foundation behind it decides whether that impression happens at all.",
    offerings: [
      {
        title: "Design and build",
        description:
          "Full website design and development, built in Framer, Webflow, or WordPress for most projects, or custom-coded when the project's complexity calls for it.",
      },
      {
        title: "Technical SEO",
        description:
          "Structured data, proper site architecture, sitemap and crawlability work, the parts of a website that determine whether Google and AI search tools can actually find and understand it.",
      },
      {
        title: "Client website management setup",
        description:
          "Proper CMS structure, Editor training where relevant, and handoff documentation, so the site doesn't require a developer every time a client wants to change a headline or add a blog post.",
      },
      {
        title: "Responsive, accessible, and fast",
        description:
          "Built to hold up across breakpoints and devices, not just the one the designer happened to be testing on.",
      },
    ],
    caseStudies: [
      {
        name: "Tutchonce",
        summary: "A four-step enquiry-to-booking website for a Lagos cleaning company.",
        image: "/images/work-tutchonce.webp",
        imageAlt: "Tutchonce cleaning services website on a laptop and phone by a bright window",
        href: "https://www.tutchonce.com.ng/",
        external: true,
      },
      {
        name: "Frauwa",
        summary: "One website carrying roofing, interiors and façades for a national contractor.",
        image: "/images/work-frauwa-web.webp",
        imageAlt:
          "Frauwa Roofs and Interior Decor website on a laptop beside roofing and marble samples",
        href: "https://www.frauwa.com.ng/",
        external: true,
      },
      {
        name: "Incash",
        summary: "A fintech marketing site shipped alongside its web and mobile apps.",
        image: "/images/work-incash.webp",
        imageAlt: "Incash mobile app on a phone held in two hands against a blue background",
        caseStudySlug: "incash",
      },
      {
        name: "YDPay",
        summary: "A Webflow redesign that sharpened legibility, accessibility and navigation.",
        image: "/images/work-ydpay.webp",
        imageAlt: "YDPay payments website shown on a laptop and phone",
        caseStudySlug: "webflow-development",
      },
    ],
    process: [
      "Every website project starts with what the business actually needs the site to do, not a template. For a brand-new identity, the website gets built as an extension of the brand system from day one.",
      "For a redesign or optimization project, the work starts with an audit: what's broken, what's slow, what's not ranking, and what's confusing real users, before anything gets touched.",
    ],
    cta: "Start your website project",
  },
  {
    slug: "product-design",
    label: "Product design",
    title: "UI/UX and Product Design for Apps and Platforms People Actually Use",
    description:
      "UI/UX and product design for web apps and mobile products, from onboarding flows to dashboards—with frontend engineering insight built in.",
    intro: "Good product design is invisible when it works, and painfully obvious when it doesn't.",
    offerings: [
      {
        title: "UI/UX design",
        description:
          "Full interface design for web and mobile products, from wireframes through to high-fidelity screens, with attention to how a product actually gets used, not just how it demos.",
      },
      {
        title: "Onboarding and first-run experience",
        description:
          "The first few screens a user sees determine whether they understand the product or abandon it. This gets designed deliberately, especially for products with multiple distinct user types.",
      },
      {
        title: "Design systems for product teams",
        description:
          "Reusable components and patterns so the product stays visually and functionally consistent as it grows and as more people touch the codebase.",
      },
      {
        title: "Frontend implementation",
        description:
          "Where needed, the designs get built directly in React/TypeScript, closing the gap between design file and shipped product.",
      },
    ],
    caseStudies: [
      {
        name: "Incash",
        summary:
          "A three-sided fintech product from onboarding to dashboard, live at 50K+ downloads.",
        image: "/images/work-incash.webp",
        imageAlt: "Incash mobile app on a phone held in two hands against a blue background",
        caseStudySlug: "incash",
      },
      {
        name: "Tryseeqr (Seeqr)",
        summary: "A privacy-first QR scanner designed for devices without native scanning.",
        image: "/images/work-seeqr.webp",
        imageAlt: "Seeqr QR scanner app on a phone with lime-green viewfinder brackets",
      },
    ],
    process: [
      "Product design work starts with understanding who's actually going to use the thing and what they're trying to accomplish, not with a Figma file. For a product with multiple user types, like Incash's employers, employees, and admin users, each flow gets designed around that specific user's context, not a one-size-fits-all interface stretched across everyone.",
      "Where frontend development is part of the engagement, the handoff between design and build is tighter because it's the same person making both sets of decisions.",
    ],
    cta: "Start your product design project",
  },
];

export const SERVICE_NAV_LINKS = SERVICE_PAGES.map(({ slug, label }) => ({
  href: `/${slug}`,
  label,
}));
