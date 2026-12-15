export type ServiceCaseStudy = {
  name: string;
  description: string;
  href?: string;
  external?: boolean;
};

export type ServicePageContent = {
  slug: string;
  label: string;
  title: string;
  description: string;
  introduction: string[];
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
    introduction: [
      "I design brand identities for companies that need to be taken seriously the moment someone sees them, not after a long explanation of what the business does. Logo systems, color and typography, pattern and texture, voice and tone, and the discipline to make sure all of it holds up whether it's on a website, a hard hat, a social post, or a business card.",
      "This is for founders and companies who need a brand that works as hard as the business behind it. Not a logo delivered in a zip file with no system behind it. A brand built to scale.",
    ],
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
        description:
          "Brand and marketing design for a Web3 education platform, where the brief was to move away from the generic crypto visual language (neon gradients, stock coin imagery) that every other project in the space was using, and build something distinctly its own. Social and marketing design, built with intention rather than category defaults.",
        href: "/work/moon-republic",
      },
      {
        name: "Zamack Consults",
        description:
          "A visual identity and marketing system built to scale across recurring campaigns, not just a one-off logo. The logo moved from two solid colors to a monochrome mark for legibility and scalability, while the purple gradient that defined the original concept moved into the marketing system instead of disappearing.",
        href: "/work/zamack-consults",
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
    title: "Website Design and Development for Businesses That Need to Be Found, Trusted, and Used",
    description:
      "Website design and development in Webflow, Framer, and custom React/TypeScript—built to look right, load fast, rank, and stay easy to manage.",
    introduction: [
      "A website is not a URL. It's the first impression most people will ever have of your business, and the infrastructure behind it, technical SEO, performance, accessibility, content management, determines whether that first impression ever happens at all. I design and build websites in Webflow, Framer, and custom React/TypeScript, depending on what the project actually needs rather than what's easiest to sell.",
      "This is for businesses and founders who need a site that looks right, loads fast, ranks, and doesn't fall apart the moment someone tries to update it themselves.",
    ],
    offerings: [
      {
        title: "Design and build",
        description:
          "Full website design and development, built in Webflow or Framer for most projects, or custom-coded in React/TypeScript when the project's complexity calls for it.",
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
        name: "Incash",
        description:
          "Marketing website and employer-facing pages for a fintech earned-wage-access platform, built alongside the mobile and web app product design. Delivered across three surfaces at once: web app, mobile app, and marketing website. The product now sits at 50K+ downloads and a 4.0 rating on Google Play.",
        href: "/work/incash",
      },
      {
        name: "Tutchonce",
        description:
          "Website design and development for a professional cleaning and facility maintenance company serving Lagos, Nigeria (residential, office, post-construction and facility maintenance services). Built around a clear four-step enquiry-to-booking flow and localized service-area pages across Lekki, Victoria Island, Ikoyi, Ikeja, Ajah and Ikorodu. Live at tutchonce.com.ng.",
        href: "https://www.tutchonce.com.ng/",
        external: true,
      },
      {
        name: "YDPay",
        description:
          "Webflow redesign and optimization for a fintech crypto platform (client details under NDA; live site at ydpay.webflow.io). Focused on rebalancing the homepage hero, improving legibility and accessibility across support and FAQ content, and building out new feature pages within an existing visual system.",
        href: "/work/webflow-development",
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
    introduction: [
      "Good product design is invisible when it works and painfully obvious when it doesn't. I design UI/UX for web apps and mobile products, from onboarding flows to dashboards, with a frontend engineering background that means design decisions get made with an understanding of how they'll actually be built, not just how they look in a static file.",
      "This is for founders and teams building a product that real users, not just the founding team, need to understand and trust on first use.",
    ],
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
        description:
          "Full product design for a fintech earned-wage-access platform, spanning a mobile app, web app, and marketing website, with three distinct user types to design for. The onboarding and first-run experience was built around clarity for users encountering the concept of earned wage access for the first time. The product is live at 50K+ downloads with a 4.0 rating on Google Play.",
        href: "/work/incash",
      },
      {
        name: "Tryseeqr (Seeqr)",
        description:
          "Product design and frontend build for a privacy-first, mobile-first QR code scanner web app, built to solve a real gap: low-end Android and iOS devices that lack native Google Lens support and can't scan QR codes otherwise. Client-side image decoding, no server uploads, no tracking. Design work included a full design system overhaul, accessibility fixes brought up to WCAG 2.1 AA compliance, and restoring the core upload flow to its simplest, lowest-friction form after early ‘improvements’ added unwanted steps.",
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
