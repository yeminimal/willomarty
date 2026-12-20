import designProcessCover from "@/assets/article-design-process.jpg.asset.json";
import articleWeb3CustomerRelationshipsCover from "@/assets/article-web3-customer-relationships.jpeg.asset.json";
import webDesignCover from "@/assets/article-web-design.jpg.asset.json";
import brandingCover from "@/assets/article-branding.jpg.asset.json";
import webflowMobileLayoutCover from "@/assets/article-webflow-mobile-layout.jpg";
import websitePlatformsCover from "@/assets/article-webflow-framer-wordpress.jpg";
import type { Article } from "@/lib/articles.shared";

/**
 * Articles live here as static content, exactly like projects in src/data/work.ts.
 * To add an article: append an entry with status "published" (or "draft" to keep it
 * hidden). The archive, homepage, detail pages and sitemap all read from this list.
 */
export const ARTICLES: Article[] = [
  {
    id: "a8454672-e49f-4283-8cde-d1bbf4e8093a",
    title: "How Webflow Handles Client Handoff: Building Sites Clients Can Actually Maintain",
    seo_title: "Webflow Client Handoff: Build Sites Clients Can Maintain",
    slug: "webflow-client-handoff-ongoing-content",
    meta_description:
      "A practical Webflow client handoff guide: structure the CMS for ongoing content, train clients in the Editor, transfer ownership and set clear support boundaries.",
    cover_image_url: "/images/webflow-client-handoff.webp",
    cover_image_alt:
      "A designer and client reviewing a website content editor and handoff checklist together.",
    cover_image_width: 1200,
    cover_image_height: 630,
    body_html: `<p>The moment a Webflow project actually gets tested is not launch day. It's three months later, when the client needs to update a price, add a new blog post, or swap out a photo, and finds out whether the site was built for them to maintain or built for the designer to keep being needed.</p>
<p>Handoff is the part of a Webflow project most designers rush, and it's exactly the part that determines whether a client relationship ends cleanly or turns into a string of small, annoying support requests for the next two years.</p>
<h2>What handoff actually means</h2>
<p>Webflow client handoff is the process of delivering a finished Webflow website project to the client. It includes transferring site ownership, sharing credentials, and providing documentation or training. That's the mechanical definition. The practical one is simpler: handoff is finished when the client can do the common tasks without calling you.</p>
<p>A clean website handoff transfer passes domain, hosting, and design components to the client and leaves nothing in the designer's name. Handing over a finished website means the client fully takes on responsibility for ongoing maintenance and future updates, which only works if they were actually set up to do it.</p>
<h2>The Editor is the whole answer to “ongoing content needs”</h2>
<p>The query that sits right next to client handoff in almost every search pattern is some version of “how do you build a site for a client who needs to update it constantly.” The answer is the same feature every time: the Webflow Editor.</p>
<p>During the walkthrough, the client should always be shown the Webflow Editor, not the Designer. The Editor is the client-facing interface where they can update content without touching the design. This sets a clear boundary between content updates, which are the client's responsibility, and design changes, which stay the designer's responsibility and usually remain billable.</p>
<p>Enabling client access to the Editor means they can edit content safely without risking structural changes to the site. For a business that publishes regularly, posts new case studies, updates pricing, or adds team members, this single feature is the difference between a site that stays current and one that goes stale within a month because every tiny edit requires an email to the developer.</p>
<p>The CMS structure has to be built with this in mind from the start, not retrofitted after launch. If a client is going to add blog posts weekly, the Collection needs fields that make sense to a non-designer: a clear title field, a featured image slot, a rich text body, tags, nothing buried in a settings panel they were never shown.</p>
<h2>What a real handoff checklist covers</h2>
<p>Every handoff should run through the same sequence, regardless of project size.</p>
<p>Final testing comes first. Before transferring anything, the project needs a genuine pre-launch review, every page, every form, every breakpoint, checked against a checklist rather than a quick scroll-through.</p>
<p>Handoff documents and resources come next. This means templatizing and documenting everything the client will need to touch themselves. A short Loom or recorded walkthrough showing exactly how to update the pages they'll actually use goes further than a written manual nobody reads.</p>
<p>Transferring ownership cleanly follows. Domain, hosting, CMS access, and any third-party integrations get moved into the client's own accounts, not left sitting under the designer's workspace indefinitely.</p>
<p>Training is where most handoffs fall short. Training clients is critical to ensure they can manage their Webflow site confidently after handoff, since good training reduces their dependency on the designer for minor updates. A live walkthrough, even a short one, where the client actually clicks through updating a page themselves while the designer watches, catches confusion before it becomes a support ticket.</p>
<p>A short grace period of ongoing support closes the loop. Offering a limited support window post-training, a week or two where quick questions get answered fast, builds trust without creating an indefinite obligation.</p>
<h2>Handoff is not the end of the relationship, it's a pivot point</h2>
<p>Here's the part agencies often miss: a good handoff is also the best moment to pitch ongoing work, not because the client needs hand-holding, but because the handoff itself makes the value of the build visible and measurable.</p>
<p>The pitch is straightforward. The site has been built to be self-manageable for content updates, and a maintenance retainer exists for anything beyond that scope, whether that's custom functionality, CMS structure changes, or periodic design refreshes. This isn't upselling for its own sake. Some clients genuinely can manage their site independently after a good handoff. Others benefit from ongoing guidance, and offering that as a structured option, rather than leaving it as an awkward ad-hoc arrangement, respects both outcomes.</p>
<p>Webflow's more recent features have made this phase smoother too. Page branching allows changes to be made to a client's live site without affecting what visitors see until the designer is ready to merge, which means post-handoff requests can be tested safely without touching the live experience the client is relying on day to day.</p>
<h2>The actual test of whether handoff worked</h2>
<p>Forget whether the documentation looks polished. The test is simple: can the client do the tasks they actually need to do, without calling the designer?</p>
<p>If a client adds a blog post and it breaks the layout, the Collection wasn't structured properly. If they can't find where to update the homepage hero image without opening a support ticket, the Editor walkthrough wasn't thorough enough. If three months after launch they're still emailing for every small change, the handoff didn't actually hand anything off.</p>
<p>A properly built Webflow site, with the CMS structured for the content the client will actually manage and a handoff process that includes real training, not just a document dump, is the difference between a site that becomes a long-term asset and one that quietly becomes another recurring support obligation nobody budgeted for.</p>
<hr><h2>Sources</h2>
<ul><li><a href="https://webflow.com/blog/hand-off-a-website">Site Handoff Transfer: How to Hand Off a Website in 6 Steps</a> — Webflow Blog</li><li><a href="https://webflow.com/blog/how-to-manage-clients-in-webflow-a-guide-to-seamless-agency-client-collaboration">How to Manage Clients in Webflow</a> — Webflow Blog</li><li><a href="https://www.devmatrix.us.com/webflow/features/webflow-client-handoff">Webflow Client Handoff</a> — DevMatrix</li><li><a href="https://university.webflow.com/resources/checklists/build-and-launch-checklist">Build &amp; Launch Checklist</a> — Webflow University</li><li><a href="https://www.flowninja.com/blog/questions-to-ask-a-webflow-agency">Hiring a Webflow Agency: 9 Questions to Ask Before You Commit</a> — FlowNinja</li><li><a href="https://getflywheel.com/layout/how-to-successfully-hand-off-websites-to-your-clients/">How to Successfully Hand Off Websites to Your Clients</a> — Flywheel</li><li><a href="https://blog.duda.co/how-to-hand-off-a-website-to-a-client">How to Hand Off a Website to a Client: The Devil Is in the Details</a> — Duda</li><li><a href="https://www.webstacks.com/blog/webflow-development-services-strategic-partner-guide">Webflow Development Services Strategic Partner Guide</a> — Webstacks</li></ul>`,
    tags: ["Webflow", "Client Handoff", "CMS", "Agencies"],
    status: "published",
    published_at: "2026-12-20T12:00:00.000Z",
    created_at: "2026-12-20T12:00:00.000Z",
    updated_at: "2026-12-20T12:00:00.000Z",
  },
  {
    id: "b84a82b1-3e35-4b6f-9046-459c3e3c59f3",
    title:
      "How Agencies Maintain Consistent Brand Voice Across Multiple Webflow Client Projects at Scale",
    seo_title: "How Agencies Maintain Consistent Brand Voice Across Webflow Projects",
    slug: "agencies-consistent-brand-voice-webflow-projects",
    meta_description:
      "A practical guide to using Webflow Shared Libraries, variables, naming conventions, and documentation to keep visual identity and brand voice consistent across client sites.",
    cover_image_url: websitePlatformsCover,
    cover_image_alt:
      "Webflow agency design system shown across desktop and mobile website layouts.",
    cover_image_width: 1536,
    cover_image_height: 1024,
    body_html: `<p>Every agency running more than two or three Webflow projects at once hits the same wall eventually. A color gets slightly off on one client site. A heading style that should be identical across pages starts drifting. A component that was built one way for Client A gets rebuilt slightly differently for Client B because nobody remembered the first version existed. None of it is a single catastrophic mistake. It is a hundred small inconsistencies compounding until the brand experience across the agency's work feels less controlled than it should.</p>
<p>The good news is that Webflow has real infrastructure built specifically to solve this, and most agencies are not using it properly, if at all.</p>
<h2>Why brand voice drifts in the first place</h2>
<p>Every new project risks drifting away from the core brand system. Without reusable components or a style library, it becomes easy for typography, color, and layout standards to deviate, eroding brand consistency one small decision at a time. This is not a discipline problem. It is a tooling and process problem. When there is no single source of truth that every team member references, each person rebuilds their own interpretation of the brand from memory, and memory is never consistent across a team.</p>
<p>The fewer design systems a single organization needs to maintain, the more consistent customer experiences become. That single sentence is the entire argument for why agencies need a shared system rather than treating each client build as a one-off.</p>
<h2>Shared Libraries: the actual Webflow feature that fixes this</h2>
<p><a href="https://webflow.com/shared-libraries">Webflow Shared Libraries unify a design system across multiple sites</a>, driving consistency, efficiency, and a cohesive visual identity. For agencies specifically, this means building a Library once (components, variables, assets) and sharing it across every client workspace that needs it.</p>
<p>For agencies that keep multiple clients in one workspace, a Library can be used to scaffold new client projects and brands. The typical approach: create a Library such as “Agency Name Starter Kit,” define commonly-used variables and components once, then install that Library on each new client site that would benefit from the starter kit. Library components and variables automatically convert to site components and variables during transfer, which means handoff to the client does not break the system that was built.</p>
<p>The results agencies report from this are not small. Jysk Webbureau, a creative web design agency, has saved 10 to 15 percent on build time for new projects using their own Shared Library of standard components. Flow Ninja, another Webflow agency, used component libraries to create a structured framework that streamlines content management and ensures design consistency across each brand in their portfolio.</p>
<h2>Brand voice is not just visual</h2>
<p>Here is the part most agencies miss entirely. A design system in Webflow is more useful when it also documents brand voice and tone, not just colors and components. Agencies should include brand guidelines, messaging, style, tone, or accessibility standards directly inside the design system documentation, not scattered across separate PDFs nobody opens.</p>
<p>A Library on Webflow should include visual identity rules such as logos, color palette, typography, and iconography, alongside the brand's voice and tone for written content, to maintain consistency in communications. Design systems unify not just how a brand looks, but how it writes, speaks, and approaches every touchpoint a customer sees. An agency managing five clients needs five separate voice documents living inside five separate systems, each one as rigorous as the visual guidelines.</p>
<h2>What this actually looks like in practice</h2>
<p>A working setup for an agency juggling multiple Webflow clients usually includes a few consistent pieces:</p>
<ul><li><strong>A documented Library, named clearly</strong> (Organization Design System or Organization Library), containing the components, variables, and assets that should be shared globally. If some aspect of a brand is shared across more than one site, that definition belongs in the Shared Library, not duplicated manually on each one.</li><li><strong>Variable modes</strong> that allow teams to maintain multiple brand variations or create responsive designs that adapt automatically, which matters when an agency is running several distinct client brands rather than variations of a single brand.</li><li><strong>Documentation that lives alongside the system itself.</strong> The documentation pages are not shared to the sites where the design system gets installed, but designers and developers can open the shared Library in Webflow to consult it directly, which keeps the reference material exactly where the work is happening instead of in a separate tool nobody checks.</li><li><strong>A clear naming and class convention</strong>, since without it, even a well-built component library degrades over time as different team members name things inconsistently. Frameworks and structured naming conventions keep typography, colors, and layouts consistent across every build, which becomes critical for brand governance once more than one person is touching a client's site.</li></ul>
<h2>The scale question</h2>
<p>The real test of whether an agency's brand consistency system works is not how it performs on one project. It is how it performs on the twentieth. Implementing a design system in Webflow helps teams overcome the real challenge of maintaining brand consistency at scale, because variables minimize design drift by providing a shared repository for a brand's fundamental elements rather than leaving every designer to reproduce them from memory.</p>
<p>An agency without this in place is not failing because the people are careless. It is failing because the system does not exist to catch drift before it ships. An agency with it in place is not succeeding because the people are more talented. It is succeeding because inconsistency gets caught at the component level, before it ever reaches a client's live site.</p>
<p>For any agency currently managing more than one or two Webflow clients without a Shared Library in place, this is the single highest-leverage fix available. Not a redesign. Not new talent. Just the infrastructure to stop every project from being rebuilt from scratch, and the documentation to make sure brand voice travels with the visual system instead of living in someone's head.</p>
<hr><h2>Sources</h2>
<ul><li><a href="https://university.webflow.com/resources/checklists/design-system-checklist">Design System Checklist</a> — Webflow University</li><li><a href="https://webflow.com/webflow-way/design-systems/libraries">When to Use a Library</a> — Webflow</li><li><a href="https://webflow.com/shared-libraries">Shared Libraries for Teams Managing Multiple Sites</a> — Webflow</li><li><a href="https://webflow.com/feature/shared-libraries">Unify Your Visual Identity Across All Your Sites</a> — Webflow</li><li><a href="https://webflow.com/blog/brand-consistency-design-systems">Brand Consistency and Design Systems</a> — Webflow Blog</li><li><a href="https://webflow.com/blog/flow-ninja-client-work">How Webflow Helps Flow Ninja Grow Their Business</a> — Webflow Blog</li><li><a href="https://webflow.com/blog/shared-libraries">Scale Your Design System to Multiple Sites With Shared Libraries</a> — Webflow Blog</li><li><a href="https://webflow.com/blog/brand-design-systems">Brand Design Systems</a> — Webflow Blog</li><li><a href="https://www.brandedagency.com/blog/scaling-webflow-sites">Scaling Webflow Sites: Team Structure, Processes, and Tooling</a> — Branded Agency</li><li><a href="https://help.webflow.com/hc/en-us/articles/41959932025235-Using-a-design-system-in-Webflow">Using a Design System in Webflow</a> — Webflow Help Center</li></ul>`,
    tags: ["Branding", "Webflow", "Design Systems", "Agencies"],
    status: "published",
    published_at: "2026-12-15T12:00:00.000Z",
    created_at: "2026-12-15T12:00:00.000Z",
    updated_at: "2026-12-15T12:00:00.000Z",
  },
  {
    id: "476fb5de-bc0a-403e-90ae-c4ad5a2a9e9c",
    title: "Web3 and Customer Relationships: How Blockchain Changes the Way Brands Connect",
    slug: "web3-customer-relationships",
    meta_description: "The relationship between a brand and its customer has always been uneven. The brand makes something. The customer buys it.",
    cover_image_url: articleWeb3CustomerRelationshipsCover.url,
    cover_image_alt: "A glowing blockchain symbol connecting a network of green and gold geometric nodes on a dark background.",
    cover_image_width: 1021,
    cover_image_height: 579,
    body_html: `<p>The relationship between a brand and its customer has always been uneven. The brand makes something. The customer buys it. Maybe the brand rewards that purchase with a points program. The customer collects enough points and redeems them for something that probably has less value than what they spent to earn it. The brand holds all the data, sets all the rules, and can change or end the program whenever it wants.</p>
<p>That arrangement worked for decades because there was no alternative. Web3 is the alternative.</p>
<p>Understanding what Web3 actually does to customer relationships is not just useful for founders building in the crypto space. It matters for any consumer brand thinking seriously about where loyalty, engagement, and community are heading, and what it means for how the brand itself needs to be built and designed.</p>
<h2>The old model and why it's running out of road</h2>
<p>Traditional customer relationship management runs on a simple premise: the brand knows the customer, the customer trusts the brand, and that trust is managed through data the brand owns and controls. Your purchase history, your preferences, your loyalty tier, all of that lives in the brand's system. If you stop shopping with them, you lose it. If they close the program, you lose it. The customer has no ownership stake in the relationship itself.</p>
<p><a href="https://www.zdnet.com.au/finance/blockchain/how-web3-is-driving-new-relationships-with-your-customers/">Web3 is enabling the next evolution of the empowered consumer, forcing brands to readjust how they relate to them.</a> A fundamental element of Web3 is governance, the ability to vote. When brands allow their consumers to have a voice and engagement increases, the brand relationship is strengthened.</p>
<p>That is a structural shift, not just a feature update. It is not "we're adding a loyalty app." It is "the nature of what a customer is to this brand is changing."</p>
<p><a href="https://medium.com/3mint/why-web3-matters-for-brands-265fc3731f97">In a Web3 world, brands and consumers can no longer exist as a unilateral relationship where brands sell and customers buy.</a> Community is loyalty, and aligning incentives by providing a sense of ownership is one of the most powerful ways to strengthen it.</p>
<h2>What ownership actually changes</h2>
<p>Here is the specific thing Web3 does that traditional CRM cannot replicate: it makes the customer's relationship with the brand portable and verifiable.</p>
<p>In a traditional loyalty program, the points you accumulate exist in the brand's database. They are the brand's data about you. In a Web3 loyalty model, the proof of your participation, your membership, your stake in the community, lives on-chain. It belongs to you. You can carry it across platforms. You can trade it. The brand cannot simply delete it when they decide to restructure their program.</p>
<p><a href="https://gracker.ai/cybersecurity-marketing-101/web3-customer-loyalty-programs">True ownership distinguishes Web3 loyalty from traditional programs.</a> Unlike traditional systems where points are controlled by the company, Web3 loyalty programs provide customers with genuine ownership of their rewards.</p>
<p><a href="https://polygon.technology/blog/hangs-guide-to-next-gen-loyalty-in-web3">Web3 shifts loyalty thinking from the earn-and-burn model to one where rewards are tradable assets.</a> NFT-powered loyalty programs serve as connective tissue linking all customer touchpoints, enabling brands to track and reward interactions across varied distribution channels.</p>
<p>Starbucks understood this early. Their Odyssey program was one of the first moves by a major consumer brand to build Web3 loyalty infrastructure, specifically because they recognized that the standard earn-and-redeem model was not creating the kind of deep brand attachment they wanted. Web3-based loyalty programs evolve to include playability, community, creativity, and ownership, introducing interactive components to the brand-consumer relationship where there are multiple decisions for a consumer to make rather than one passive transaction.</p>
<h2>Community as infrastructure, not marketing</h2>
<p>The hardest thing for traditional brand teams to understand about Web3 customer relationships is that community is not a marketing channel. It is the product.</p>
<p><a href="https://dev.to/indomitech/reinventing-brands-in-the-decentralised-era-web3-immersive-worlds-and-user-owned-identity-2g71">In Web3, branding moves beyond logos and slogans towards verifiable ownership and community governance.</a> Brands can issue tokens or NFTs that represent not just collectibles but stakes in the brand itself. Community ownership has become central, and users increasingly expect a voice through DAOs.</p>
<p>This changes what a designer gets briefed on. If your customers are also governance participants, the design of the product, the community platform, the brand experience, all of it has to reflect a two-way relationship rather than a one-directional broadcast. You cannot design a top-down brand experience for a bottom-up relationship model and expect it to feel authentic. The visual identity, the UX, the tone of communication, they all have to signal that the person on the other side is a participant, not just a recipient.</p>
<p><a href="https://blogs.lse.ac.uk/businessreview/?p=47468">The potential applications of Web3 in brand engagement are vast. Brands can use fractional ownership and sharing models to connect with consumers through different channels at low entry levels.</a> Decentralised loyalty platforms employing gamification elements can enhance customer engagement in ways traditional points systems cannot.</p>
<h2>Data ownership: the relationship shift nobody talks about enough</h2>
<p>There is a third dimension to how Web3 changes customer relationships that gets less attention than loyalty programs and community governance, but it may be the most significant long-term: data ownership.</p>
<p>In a Web3 world, customers own their own data and choose who they share it with. Brands moving into Web3 must keep in mind that this is not simply about digital products. It is a fundamental shift in the relationship between brands and consumers.</p>
<p>That means Web3 brands are operating in a world where they cannot simply harvest customer data and use it however they want. The relationship has to be built on opt-in. Customers choose what to share, and what they share comes with the expectation of value in return.</p>
<p>On-chain analytics provide auditable engagement metrics, replacing vague impressions with verifiable data. For a brand, this is actually an opportunity. The data you get from an on-chain customer relationship is cleaner and more actionable than anything a cookie-based tracking system produces, because it reflects actual behavior rather than inferred behavior.</p>
<h2>What this means if you're building a Web3 consumer brand right now</h2>
<p>The question is not whether Web3 will change customer relationships. It already has for the brands building in this space. The question is whether the brand, the product, and the design are keeping up with the shift.</p>
<p><a href="https://www.pwc.com/us/en/tech-effect/emerging-tech/enhance-customer-engagement-with-web3.html">Web3 technology can help you offer more ownership and control, create better customer experiences, and grow engagement and loyalty.</a> The key is to proceed in a way that controls costs and manages risks while boosting flexibility and trust.</p>
<p><a href="https://pwc.com/us/en/tech-effect/emerging-tech/what-is-web3.html">Aligned incentives, ownership of digital property, and community are three deeply intertwined elements.</a> Over the next few years, a company's online presence is expected to become heavily dependent on digital ownership and transactions.</p>
<p>If you are designing a Web3 consumer brand and the customer relationship strategy still looks like a traditional points program with a blockchain label on top, that is not a Web3 customer relationship. It is a Web2 program in Web3 packaging. The difference matters to the people you are trying to attract, and it shows in how the product feels to use and how the brand feels to belong to.</p>
<p>The brands getting this right are not the ones with the most sophisticated blockchain infrastructure. They are the ones where the ownership model, the community design, and the brand identity are all pointing in the same direction: toward a relationship where the customer is a participant, not just a purchase record.</p>
<hr>
<h2>Sources</h2>
<ul><li><a href="https://www.zdnet.com.au/finance/blockchain/how-web3-is-driving-new-relationships-with-your-customers/">How Web3 is Driving New Relationships With Your Customers</a> — ZDNet</li><li><a href="https://www.pwc.com/us/en/tech-effect/emerging-tech/enhance-customer-engagement-with-web3.html">Five Ways to Deepen Customer Engagement and Loyalty With Web3</a> — PwC</li><li><a href="https://gracker.ai/cybersecurity-marketing-101/web3-customer-loyalty-programs">Revolutionizing Customer Loyalty: How Web3 is Transforming Brand Engagement</a> — Gracker AI</li><li><a href="https://www.simon-kucher.com/insights/web3-loyalty-programs-how-digital-ownership-will-help-build-long-lasting-customer">Web3 Loyalty Programs: How Digital Ownership Will Help Build Long-Lasting Customer Relationships</a> — Simon-Kucher</li><li><a href="https://medium.com/3mint/why-web3-matters-for-brands-265fc3731f97">Why Web3 Matters for Brands</a> — 3mint</li><li><a href="https://polygon.technology/blog/hangs-guide-to-next-gen-loyalty-in-web3">Hang's Guide to Next-Gen Loyalty in Web3</a> — Polygon</li><li><a href="https://blogs.lse.ac.uk/businessreview/?p=47468">Web3 and Brand Engagement</a> — LSE Business Review</li><li><a href="https://dev.to/indomitech/reinventing-brands-in-the-decentralised-era-web3-immersive-worlds-and-user-owned-identity-2g71">Reinventing Brands in the Decentralised Era</a> — DEV Community</li></ul>`,
    tags: ["Web3", "Branding", "Customer Relationships"],
    status: "published",
    published_at: "2026-12-08T20:10:26.000Z",
    created_at: "2026-12-08T20:10:26.000Z",
    updated_at: "2026-12-08T20:10:26.000Z",
  },
  {
    id: "a0d03fef-75f6-4d01-8bf9-965c88e167bf",
    title: "How Webflow Agencies Manage Multiple Client Websites Without Losing Track",
    slug: "webflow-client-website-management",
    meta_description:
      "A working practitioner's account of how to structure, manage, and hand off multiple client websites in Webflow — covering workspaces, design systems, client collaboration, and where Webflow beats Wix for agency work.",
    cover_image_url: "/images/webflow-agency-management-og.webp",
    cover_image_alt:
      "Webflow agency management: organizing multiple client websites, design systems, and collaboration workflows.",
    cover_image_width: 1200,
    cover_image_height: 630,
    body_html: `<p><strong>Direct answer:</strong> Webflow agencies manage multiple client projects by separating work across a Workspace structure, applying consistent naming conventions and design systems across sites, using Webflow's native client handoff and Editor access to reduce revision cycles, and building reusable component libraries rather than designing from scratch for each project. The system compounds over time: the third client benefits from the infrastructure the first two forced you to build.</p>
<p>I currently maintain active Webflow projects across a range of client types: a technology management company based in Canada, a web3 fintech platform, a property management company in Nigeria, a waste management firm in British Columbia. These sites are live, they receive ongoing updates, and their clients have varying levels of technical confidence.</p>
<p>Managing them without a system would be chaos. This article documents what that system actually looks like in practice, plus an honest evaluation of where Webflow wins and where it creates friction for agency work.</p>
<h2>How Do Agencies Manage Webflow Projects for Multiple Clients?</h2>
<p>The core answer is workspace separation, naming discipline, and design system investment. Here is how each one works:</p>
<h3>Workspace structure</h3>
<p>Webflow's Workspace model allows agencies to manage multiple client sites under one account without clients having direct access to other clients' projects. Each site sits in a workspace, and billing can be assigned per site or managed centrally depending on the arrangement.</p>
<p>The practical implication: a client's site should live in a workspace they can eventually own. If a client ever wants to move their site to their own Webflow account or hand it to another agency, a workspace that belongs to them from the start makes that transition clean. Setting this up correctly at the project kickoff saves significant negotiation later.</p>
<h3>Naming conventions</h3>
<p>When you have ten active projects open in your dashboard, naming discipline is not optional. A consistent naming structure for pages, classes, symbols, and assets makes it possible to work across projects without constantly reorienting yourself.</p>
<p>A system that has worked across my projects:</p>
<ul><li><strong>Sites:</strong> <code>[ClientName]-[Year]</code> for internal reference (e.g., <code>Zaytrix-2025</code>)</li><li><strong>Pages:</strong> lowercase with hyphens matching the URL structure (e.g., <code>about</code>, <code>services-overview</code>, <code>contact</code>)</li><li><strong>Classes:</strong> BEM-adjacent naming, component-first (e.g., <code>hero__heading</code>, <code>nav__link--active</code>)</li><li><strong>CMS Collections:</strong> named for the content type, not the page it appears on (e.g., <code>Case Studies</code> not <code>Homepage Features</code>)</li><li><strong>Assets:</strong> <code>[purpose]-[descriptor]-[size]</code> (e.g., <code>hero-bg-mobile.jpg</code>, <code>logo-dark.svg</code>)</li></ul>
<p>This is not glamorous work. It is the kind of discipline that makes the difference between handing off a project cleanly and having a client call six months later because nobody can find the contact form.</p>
<h3>Design system investment</h3>
<p>The biggest efficiency gain in multi-client Webflow work is building a reusable component library. Not shared across clients — Webflow does not support cross-site component libraries natively — but as a reusable starting structure that you clone and adapt per project.</p>
<p>A starter kit with a grid system, type scale, spacing tokens, button states, form styles, and navigation variants cuts the setup time on a new project by 40-60% in my experience. The first time you build it costs time. The tenth project it touches pays for it many times over.</p>
<h2>How Do You Use Webflow for Client Website Management?</h2>
<p>Client website management in Webflow breaks into two distinct problems: managing the build, and managing the client's ongoing access to their own site.</p>
<h3>During the build</h3>
<p>For agency-side project management, Webflow itself is not a project management tool. It does not track tasks, deadlines, or client feedback natively. The build phase requires an external layer: I use Notion for project scope and content collection, Loom for async feedback rounds, and direct Webflow sharing links for design review.</p>
<p>Webflow's Stage and Publish workflow maps reasonably well to a client review cycle:</p>
<ol><li>Build on the staging subdomain (<code>clientname.webflow.io</code>)</li><li>Share a password-protected staging link for client review</li><li>Apply revisions</li><li>Publish to the custom domain</li></ol>
<p>The staging/live separation means clients can review in context without you shipping half-finished pages to a live URL. This is a genuine advantage over CMS platforms that do not separate staging and production cleanly.</p>
<h3>After handoff</h3>
<p>Webflow's Editor is the right tool for clients who need to update content without touching the Designer. The Editor surfaces only the text, images, and CMS fields you explicitly make editable. It strips away the complexity of the full platform and gives clients a clean, word-processor-like interface.</p>
<p>For clients with low technical confidence, the Editor is the reason Webflow works. They update their own news articles, team bios, and event listings without filing a ticket. For clients who need something more than that, Webflow Memberships and CMS APIs open more complex possibilities.</p>
<h2>Is Webflow Good for Web Design Agencies and Client Work?</h2>
<p>Yes, with specific caveats.</p>
<p>Webflow is the strongest platform for agency client work when:</p>
<ul><li>The site is primarily marketing-focused (landing pages, case study pages, service pages, blog)</li><li>The client needs design fidelity to a specific visual standard without custom code</li><li>You want to hand off ongoing CMS updates to a client without training them in a full CMS admin</li><li>The project needs animations and interactions that would require JavaScript on other platforms</li><li>The agency wants to retain clean, exportable HTML/CSS/JS as a deliverable option</li></ul>
<p>Webflow creates friction when:</p>
<ul><li>The project requires complex e-commerce logic (Webflow's e-commerce is functional but limited compared to Shopify for mid-to-large stores)</li><li>The client's budget cannot cover a Webflow hosting plan alongside your agency fee</li><li>The site needs deep backend functionality that would require a full custom application</li><li>The client insists on WordPress because their internal team already knows it</li></ul>
<p>The workflow-to-client-management problems that searches like “evaluate Webflow on workflow/client management problems” are pointing at are real. They tend to cluster around three issues: plan costs add up quickly across a large client roster, the Designer learning curve is steeper than page builders like Elementor or Squarespace, and site migrations out of Webflow are painful if a client decides to move platforms.</p>
<p>None of these are disqualifying. They are constraints to plan around, not reasons to avoid the platform.</p>
<h2>Webflow vs Wix for Agency Client Work</h2>
<p>This comparison comes up consistently when agencies evaluate platforms. Here is an honest breakdown:</p>
<table><thead><tr><th>Dimension</th><th>Webflow</th><th>Wix</th></tr></thead><tbody><tr><td>Design control</td><td>Pixel-level, full CSS access</td><td>Template-constrained, limited override</td></tr><tr><td>Client editor</td><td>Clean, restricted editing surface</td><td>Full platform access (more confusion risk)</td></tr><tr><td>CMS flexibility</td><td>Relational CMS, custom collections</td><td>Basic dynamic pages</td></tr><tr><td>Animation / interactions</td><td>Native, no JavaScript required</td><td>Limited, mostly template presets</td></tr><tr><td>E-commerce</td><td>Functional for small stores</td><td>More accessible for non-technical clients</td></tr><tr><td>Learning curve (agency)</td><td>Steep</td><td>Shallow</td></tr><tr><td>Learning curve (client, post-handoff)</td><td>Low with Editor</td><td>Variable</td></tr><tr><td>Hosting cost</td><td>Per-site plan</td><td>Included with Wix subscription</td></tr><tr><td>Export</td><td>Clean HTML/CSS/JS export available</td><td>No clean export</td></tr><tr><td>Design system support</td><td>Style variables, classes, components</td><td>Limited</td></tr><tr><td>White-labeling for agencies</td><td>Available via Workspace plans</td><td>Limited</td></tr><tr><td>AI site builder</td><td>Webflow AI (beta)</td><td>Wix ADI</td></tr><tr><td>Best for</td><td>Custom, design-led marketing sites</td><td>Quick, low-budget client turnarounds</td></tr></tbody></table>
<p><strong>The honest verdict for agencies:</strong> Webflow is the better platform for work that is meant to be distinct and high-fidelity. Wix is faster for commodity work. If your agency positioning is built on design quality, Webflow is the right infrastructure. If you are building low-cost, high-volume sites for local businesses, Wix's lower friction may be a better operational fit.</p>
<p>The decision also depends on client type. A consumer brand or funded startup that cares about their visual presence will respond well to a Webflow-built site. A local electrician or accountant who needs basic web presence and nothing else may not need the additional cost or complexity.</p>
<h2>How Do Agencies Use Webflow to Build and Maintain Design Systems for Clients?</h2>
<p>This is where Webflow has matured significantly and where the platform genuinely rewards investment.</p>
<p><strong>Style variables</strong> (Webflow's CSS custom properties implementation) allow agencies to define a client's color palette, type scale, and spacing system once and reference it across every element in the site. When a client changes their brand color, you update one variable and the entire site reflects it.</p>
<p><strong>Component-based design</strong> in Webflow (Symbols, now Components in newer Webflow) allows you to build a navigation, footer, or card structure once and reuse it across the site. Changes to the component update every instance. For agencies managing sites with 20-100 pages, this is the difference between a half-hour update and a full day of manual edits.</p>
<p>The workflow for building a design system inside a Webflow project:</p>
<ol><li>Define style variables for color tokens (brand colors, neutrals, semantic colors like success/error), type scale (base size, heading scale, line heights), and spacing units</li><li>Build global components (nav, footer, section wrappers, button variants) as Components before building any pages</li><li>Build page-level sections from those components rather than from scratch</li><li>Document the class naming system and variable names in a Notion or Google Doc linked in the client's handoff package</li></ol>
<p>The documentation step is the one most agencies skip. It is also the one that determines whether the site can be maintained by anyone other than the original designer six months later.</p>
<h2>Common Webflow Issues for Agencies and How to Handle Them</h2>
<p><strong>The class bloat problem.</strong> When multiple designers work on a site, or when a site is built quickly without naming discipline, Webflow projects accumulate hundreds of redundant classes. The Webflow Style Panel becomes unusable. Prevention is the only real fix: enforce naming conventions from day one and do a class audit before handoff.</p>
<p><strong>Client-side edit errors.</strong> Clients using the Editor sometimes break layouts by pasting rich text with inline styles into plain text fields, or by uploading images without following the specified dimensions. Prevention: build detailed content guidelines into the handoff package. Mitigation: use custom fields with character limits and image crop constraints wherever possible.</p>
<p><strong>CMS reference limits.</strong> Webflow CMS collections have field limits and reference limits that become constraints on complex sites. A site that needs to reference three or more CMS collections from a single collection item (e.g., a portfolio case study that references services, industries, and team members) can hit Webflow's relational limits quickly. Plan the data model before building the CMS, not after.</p>
<p><strong>Hosting cost scaling.</strong> As an agency roster grows, Webflow hosting costs accumulate. A studio managing 20 client sites across different plan tiers is paying a meaningful monthly sum. Build this into your retainer pricing from the start rather than absorbing it as an overhead line item.</p>
<p><strong>Interactions on mobile.</strong> Webflow's interactions system is powerful but requires specific attention to mobile behavior. Interactions built on the desktop breakpoint do not automatically work correctly on mobile. Test every interaction on a real device, not just the Webflow Designer's mobile preview mode.</p>
<h2>Frequently Asked Questions</h2>
<h3>How do agencies manage Webflow projects for multiple clients?</h3>
<p>Agencies manage multiple Webflow projects by using Webflow Workspaces to separate client sites, applying consistent naming conventions across pages, classes, and assets, building reusable component libraries that speed up new project setup, and using Webflow's staging-to-live workflow for clean client review cycles.</p>
<h3>Is Webflow good for agency client work?</h3>
<p>Yes, particularly for design-led marketing sites where visual fidelity and animation quality matter. Webflow is the strongest platform for custom, branded web builds that need to be handed off to a client for ongoing CMS updates. It creates friction for complex e-commerce, heavy backend functionality, and clients with very low technical confidence or tight budgets.</p>
<h3>How do I hand off a Webflow project to a client?</h3>
<p>A clean Webflow client handoff typically includes: transferring the site to a workspace the client owns (or can access), setting up Webflow Editor access with appropriate content fields made editable, publishing the site to the client's custom domain, providing a written content update guide, and running a 30-minute walkthrough session. Document the class naming system and site structure so future maintenance is possible without you.</p>
<h3>Can multiple designers work on the same Webflow project?</h3>
<p>Yes. Webflow supports multiple collaborators on a project through Workspace seats. The main challenge is class naming collision and design inconsistency when multiple people are building simultaneously. A shared design system document and clear component ownership prevent most conflicts.</p>
<h3>How do you build a design system in Webflow for a client?</h3>
<p>Define style variables for the client's color tokens and type scale first. Build global components (navigation, footer, button variants, section wrappers) before building any pages. Use Components (formerly Symbols) for any element that appears on more than one page. Document the naming system and variable definitions in a handoff document. Run a class audit before final delivery.</p>
<h3>What are the biggest Webflow issues agencies face?</h3>
<p>The most common issues are class bloat from inconsistent naming, client editing errors in the Webflow Editor, CMS relational field limits on complex data models, hosting cost accumulation across a large client roster, and interactions that work on desktop but break on mobile without specific testing.</p>
<h3>Is Webflow better than Wix for agency work?</h3>
<p>Webflow is better for design-led, custom-built sites where visual quality and design system consistency matter. Wix is faster for low-cost, high-volume builds where the client needs to manage their own site with minimal training. The choice depends on your agency's positioning and the client profile you are serving.</p>
<h2>Relevant Work</h2>
<p>Explore the <a href="https://willomarty.net.ng/work/webflow-development">Webflow websites I have built and managed for clients</a>.</p>
<p>If you are looking for a designer to build or take over an ongoing Webflow client roster, <a href="https://willomarty.net.ng/contact">get in touch</a>.</p>`,
    tags: ["Webflow", "Client Management", "Agency Workflow", "Web Design"],
    status: "published",
    published_at: "2026-12-04T12:00:00.000Z",
    created_at: "2026-11-28T12:00:00.000Z",
    updated_at: "2026-12-04T12:00:00.000Z",
  },
  {
    id: "4fa0e1bc-908f-4ce6-8736-6fe1d94b667e",
    title: "Evaluating Webflow on Workflow and Client Management: What the Platform Gets Right and Where It Fights You",
    slug: "evaluating-webflow-workflow-client-management",
    meta_description:
      "An honest evaluation of Webflow for designers and clients, covering workflows, workspace decisions, client management and project handoff.",
    cover_image_url:
      "https://cdn.builder.io/api/v1/image/assets%2Ff029e48f71974ee389ffe944b9d634a1%2Fadc03126bec94d13824bbc69e58b1aa7?format=webp&width=800&height=1200",
    cover_image_alt:
      "Green and gold Webflow workflow illustration with a laptop, project calendar, client team, checklist, and completed tasks.",
    cover_image_width: 1600,
    cover_image_height: 900,
    body_html: `<p>If you're searching for a "website designer near me" and they tell you they build in Webflow, here's what you should actually understand about what that means for how your project gets managed, delivered, and handed to you after launch.</p>
<p>And if you're a Webflow designer or Webflow developer trying to figure out whether this platform is actually the right long-term infrastructure for your client work, this is an honest evaluation from someone who has built with it.</p>
<p>The short version: Webflow is genuinely one of the best tools available for professional web design and development. It carries a 4.4 out of 5 on G2 across 995 verified reviews, which for a platform handling the complexity it does, is a real number. But the workflow and client management experience has specific friction points that neither the marketing material nor the tutorial library tends to prepare you for. Those friction points are worth naming plainly.</p>
<h2>What Webflow actually solves well</h2>
<p>The core promise of Webflow is that it closes the gap between design and production. A Webflow designer builds directly in the browser, making decisions in a visual environment that generates clean, structured HTML, CSS, and JavaScript. Webflow solves slow updates, developer dependency, template constraints, and the kind of migration pain that makes switching platforms feel like starting over.</p>
<p>For client website management with Webflow specifically, the platform's split between the Designer and the Editor is where the real value lives. The Designer is where the Webflow designer or developer works, full control over structure, styling, and functionality. The Editor is what the client gets after handoff, a simplified interface where they can update text, swap images, and manage CMS content without touching the design or breaking anything structural.</p>
<p>One thing that comes up consistently from people who've worked alongside a Webflow designer is that the platform lets them review progress, give clear feedback, and make small text or content changes without worrying about breaking anything. That is the ideal version of how the client-designer relationship works in Webflow, and when it works, it genuinely does work well.</p>
<p>Editor-accessible management means marketing teams can add, edit, and publish CMS items through the Editor without touching the Designer or requiring development support. For a business that publishes content regularly but doesn't have an in-house developer, this is the entire value proposition.</p>
<h2>Where the workflow starts fighting you</h2>
<p>Here's the honest part.</p>
<p>Poor client management in Webflow can lead to miscommunication, scope creep, and project delays. That is true of any platform, but Webflow has some structural specifics that make this worse if you don't set up the engagement correctly from the start.</p>
<p>The first real decision every Webflow developer has to make at the start of a project is whether to build on their own workspace or the client's. If you build on your own workspace, no one touches the project until you transfer it. If you build on the client's workspace, you avoid transfer problems from the beginning and the client can get used to the Editor in time. Both choices have tradeoffs. Neither is obviously correct. And the wrong choice creates friction at handoff that is entirely avoidable with a conversation that most designers don't have with clients upfront.</p>
<p>The billing and workspace situation compounds this. Recent changes to client billing and workspaces have increased costs and complicated workflows for Webflow designers, with the community asking for it to be easier to set up client accounts and provide the right level of access. This isn't a hypothetical complaint. It's a real operational headache that affects the cost structure of any Webflow designer or developer working with multiple clients.</p>
<p>Clients often see the front-end result but may not fully understand the depth of work behind the scenes. This gap in understanding is where client management becomes critical. Webflow doesn't solve that gap by itself. It gives you the tools to manage it, but the communication structure, the milestone reviews, the scope definition, all of that still has to come from the designer or developer running the engagement.</p>
<p>Users across G2 reviews consistently note missing features in Webflow which hinder efficient editing and project management on larger scales. On smaller projects, this rarely surfaces. On anything with multiple collaborators, complex CMS structures, or clients with frequent change requests, the platform's limitations in multi-language management and advanced custom code flexibility become real friction, not theoretical ones.</p>
<h2>What client website management with Webflow actually requires</h2>
<p>Webflow does not make client management automatic. What it does is give a good Webflow designer or Webflow developer the infrastructure to build a clean, manageable client relationship, if they use it deliberately.</p>
<p>Client management in Webflow is not a soft skill. It is a structured operational system that directly impacts profitability and reputation. Building a repeatable collaboration framework is essential for scalability and long-term growth.</p>
<p>That means: defining communication structure before the project starts, not mid-build. Setting up the workspace correctly at the beginning, not scrambling at handoff. Using the Editor properly so the client's post-launch updates don't require a developer every time something needs changing. And being clear about what the CMS can and cannot do before the client asks for something the structure doesn't support.</p>
<p>QA should include responsive testing across devices, form submission checks, CMS content review, broken link testing, and speed optimization review before any project is handed over. Skipping any of those steps is where post-launch problems start, and post-launch problems are where client relationships quietly break down.</p>
<h2>How this affects who you hire</h2>
<p>If you're searching "website designer near me" and trying to decide between someone who builds in Webflow and someone who doesn't, the platform itself is less important than whether the person using it understands the workflow well enough to protect you from the friction points above.</p>
<p>A Webflow designer who hands you a site on the wrong workspace, with no Editor training, no CMS documentation, and no clear handoff process has not done you a service regardless of how good the site looks. The design is one deliverable. The operational setup that lets you actually manage the site after launch is a separate deliverable, and it requires just as much intention.</p>
<p>The right Webflow developer is not just someone who knows the platform. It is someone who understands that their job includes setting up the client's side of the relationship correctly, and who treats that as part of the work, not an afterthought after the launch call ends.</p>
<hr>
<h2>Sources</h2>
<ul><li><a href="https://webflow.com/blog/how-to-manage-clients-in-webflow-a-guide-to-seamless-agency-client-collaboration">How to Manage Clients in Webflow</a> — Webflow Blog</li><li><a href="https://www.g2.com/products/webflow/reviews">Webflow Reviews</a> — G2</li><li><a href="https://www.lowcode.agency/blog/what-problems-does-webflow-solve">What Problems Does Webflow Solve</a> — Lowcode Agency</li><li><a href="https://www.lowcode.agency/blog/how-to-manage-a-website-redesign-project">How to Manage a Website Redesign Project</a> — Lowcode Agency</li><li><a href="https://www.appsrow.com/blog/how-to-manage-clients-in-webflow">How to Manage Clients in Webflow</a> — Appsrow</li><li><a href="https://www.flowninja.com/blog/10-common-webflow-problems-and-how-to-fix-them">10 Common Webflow Problems and How to Fix Them</a> — FlowNinja</li><li><a href="https://discourse.webflow.com/t/to-webflow-solutions-for-client-billing-workspace-changes/202520">Client Billing &amp; Workspace Changes</a> — Webflow Community Forum</li><li><a href="https://webflow.com/blog/scaling-webflow-projects">Scaling Webflow Projects</a> — Webflow Blog</li></ul>`,
    tags: ["Webflow", "Web Design", "Client Management", "Workflow"],
    status: "published",
    published_at: "2026-11-24T21:16:42.000Z",
    created_at: "2026-11-24T21:16:42.000Z",
    updated_at: "2026-11-24T21:16:42.000Z",
  },
  {
    id: "bc4272b1-0d16-41bb-8f8f-71948fc27768",
    title: "Web3 Business Analytics for Consumer Brands: Why You're Measuring the Wrong Things",
    slug: "web3-business-analytics-consumer-brands",
    meta_description:
      "Learn which on-chain and off-chain analytics Web3 consumer brands should track, from wallet retention and revenue per wallet to audience engagement.",
    cover_image_url:
      "https://cdn.builder.io/api/v1/image/assets%2Ff029e48f71974ee389ffe944b9d634a1%2F28ae681a8d114363a3ea19b3b4a4a979?format=webp&width=800&height=1200",
    cover_image_alt:
      "Web3 business analytics for consumer brands, illustrating blockchain metrics, wallet retention, consumer engagement and revenue growth.",
    body_html: `<p>Most Web3 founders running consumer brands are tracking the wrong numbers. Not because they're careless, but because they imported metrics from a playbook that was never built for how Web3 actually works.</p>
<p>Pageviews. Social media followers. Email open rates. Discord member count. These are the numbers that feel familiar, the ones that look good in a deck and make a team feel like things are moving. And in a traditional consumer brand, they tell a useful enough story.</p>
<p>In Web3, they're mostly noise.</p>
<p>Traditional metrics like pageviews and sign-ups don't capture the full picture for Web3 products. The reason is structural. Web3 marketing analytics replaces Web2 KPIs with wallet-native equivalents like Revenue Per Wallet, Cost Per Wallet, and wallet retention rate. These aren't just new names for old metrics. They measure fundamentally different things, and chasing the old metrics while ignoring the new ones is how consumer brands in this space end up with large audiences that don't convert and communities that look active but generate no real growth.</p>
<h2>The vanity metric trap is worse in Web3</h2>
<p>Every founder has been warned about vanity metrics. High follower count, low engagement. Big email list, nobody opens. The warnings are the same in Web3 but the stakes are higher, because the gap between what looks like traction and what actually is traction is much wider.</p>
<p>Marketing teams optimize for vanity metrics while ignoring the on-chain data costs that directly impact protocol sustainability, and vanity metrics are protocol liabilities. A Web3 consumer brand with 50,000 Twitter followers and 200 active wallets is not a healthy brand. It is a brand performing health in front of an audience that hasn't actually shown up where it counts.</p>
<p>The on-chain data tells the real story. Wallet connections, token transactions, smart contract interactions, return wallet visits, these are the signals that show whether people are actually participating in the product, not just following it from a distance.</p>
<p>In Web2, marketers rely on cookies, email IDs, and traditional analytics platforms. In Web3, you can't depend on those. Your marketing metrics need to merge traditional KPIs with on-chain insights, tracking not only how users arrive but also how they transact, hold assets, and engage with your on-chain apps over time.</p>
<h2>What Web3 business analytics actually needs to track</h2>
<p>The metrics that matter for a Web3 consumer brand split cleanly into two categories: on-chain data and off-chain data. Neither one alone gives you the full picture.</p>
<p>Using Web2 data, you can track metrics like website traffic, social media engagement, and email open rates, but using on-chain data, you can track metrics like token transactions, wallet addresses, and smart contract interactions. The mistake most founders make is treating these as alternatives. They are complements. Off-chain data tells you how people discover and approach the brand. On-chain data tells you what they actually do when they get there.</p>
<p>On-chain metrics capture user and asset activity recorded on a blockchain, including wallet interactions, smart contract calls, and token movements, offering visibility that is completely unavailable to traditional web analytics.</p>
<p>For a Web3 consumer brand specifically, the metrics worth watching are:</p>
<ul><li>Wallet retention rate (do people come back?)</li><li>Revenue Per Wallet (how much is each active wallet worth over time?)</li><li>Cost Per Wallet (what does it actually cost to acquire a wallet that participates?)</li><li>The ratio of on-chain activity to off-chain audience size, which is the clearest single signal of whether your brand is converting interest into actual participation</li></ul>
<p>Even in crypto, raising awareness of your brand is a prerequisite for everything that comes next. The off-chain metrics still matter for top-of-funnel. But if you stop measuring there, you're only tracking the beginning of the journey and calling it the destination.</p>
<h2>Why this matters from the design side</h2>
<p>Here's the angle that doesn't get talked about enough: what you measure determines what you build. And what you build is what a designer is asked to design.</p>
<p>I work in brand and web design for Web3 projects, and the clearest signal that a project's analytics strategy is broken is when the design brief is built entirely around traditional conversion metrics. "We need more signups." "Increase time on page." "Grow the Discord." These are real goals, but if they're the only goals, the product and the brand end up optimized for the wrong stage of the funnel.</p>
<p>A founder who is measuring wallet retention rate gives a designer a completely different brief than one who is measuring Discord member count. The first is building for repeat engagement, for trust, for the kind of experience that makes someone come back and bring their wallet. The second is building for an audience that may never actually participate in the product at all.</p>
<p>For Web3 product managers, traditional analytics tools often fall short. The decentralized and pseudonymous nature of Web3 necessitates a new approach to understanding user journeys, spanning from off-chain website visits to on-chain transactions. When that understanding isn't in place, the design brief reflects the gap, and the product that gets built reflects the design brief. The measurement problem becomes a product problem becomes a brand problem, all because nobody questioned whether the original metrics made sense for how Web3 actually works.</p>
<h2>Tools worth knowing</h2>
<p>For founders who want to close this gap, a few tools do this work well:</p>
<ul><li><a href="https://formo.so">Formo</a> is built specifically to bridge on-chain and off-chain data in a single dashboard, which is the core infrastructure problem.</li><li><a href="https://dune.com">Dune Analytics</a> is the go-to for ecosystem-level on-chain queries if you want to go deeper into raw blockchain data.</li><li><a href="https://www.a16zcrypto.com/posts/article/measuring-growth-in-crypto">a16z Crypto's growth framework</a> is worth reading as a foundation for thinking about crypto growth funnels before you pick any tool.</li></ul>
<p>The common thread across all of them is the same point: while standard analytics provide a baseline, on-chain KPIs offer a truer picture of engagement. Standard analytics are where you start. On-chain KPIs are where you learn whether anything you're doing actually matters.</p>
<h2>The question to bring to your next analytics review</h2>
<p>If your brand's most-watched metrics would look identical on a Web3 project and a traditional SaaS product, something is wrong. Web3 gives you data that no traditional brand has ever had access to: a permanent, auditable record of exactly how users interact with your product, with no cookies required and no third party in the middle.</p>
<p>That's not a constraint. It's an advantage. The brands that figure out how to use it are the ones building the kind of analytics strategy that actually maps to how their product works.</p>
<p>The ones still chasing Discord member count are building an audience. The ones tracking wallet retention and Revenue Per Wallet are building a business.</p>
<hr>
<h2>Sources</h2>
<ul><li><a href="https://formo.so/blog/what-is-web3-marketing-analytics-a-complete-guide">What is Web3 Marketing Analytics</a> — Formo</li><li><a href="https://formo.so/blog/15-web3-metrics-that-drive-real-growth">15+ Web3 Metrics That Drive Real Growth</a> — Formo</li><li><a href="https://www.rzlt.io/blog/blockchain-analytics-marketing-for-web3-growth-using-on-chain-data">Blockchain Analytics Marketing for Web3 Growth</a> — RZLT</li><li><a href="https://www.chainscorelabs.com/blog/crypto-marketing-and-narrative-economics/bear-vs-bull-marketing/the-data-cost-why-youre-measuring-the-wrong-marketing-kpis">The Data Cost: Why You're Measuring the Wrong Marketing KPIs</a> — Chainscore Labs</li><li><a href="https://www.a16zcrypto.com/posts/article/measuring-growth-in-crypto">Measuring Growth in Crypto</a> — a16z Crypto</li><li><a href="https://formo.so/blog/web3-product-analytics-best-practices-and-benefits">Web3 Product Analytics: Best Practices and Benefits</a> — Formo</li><li><a href="https://dune.com">Dune Analytics</a></li></ul>`,
    tags: ["Web3", "Analytics", "Marketing", "Consumer Brands"],
    status: "published",
    published_at: "2026-11-23T22:00:15.000Z",
    created_at: "2026-11-23T22:00:15.000Z",
    updated_at: "2026-11-23T22:00:15.000Z",
  },
  {
    id: "72b184ea-1466-4ce8-9619-46182bf80268",
    title: "What Makes a Web3 Consumer Brand Actually Work",
    slug: "what-makes-a-web3-consumer-brand-work",
    meta_description:
      "A Web3 consumer brand needs more than a logo and a whitepaper. Learn how trust, consistency, emotion and intentional design can make unfamiliar technology approachable.",
    cover_image_url:
      "https://cdn.builder.io/api/v1/image/assets%2Ff029e48f71974ee389ffe944b9d634a1%2F39032ff95edf41758310d905807067a8?format=webp&width=800&height=1200",
    cover_image_alt:
      "Web3 Consumer Brands illustration with a smartphone, wallet, and blockchain symbols",
    body_html: `<p>Most Web3 projects are not consumer brands. They are technology announcements wearing a logo.</p>
<p>That distinction matters more than the ecosystem likes to admit. And it matters most to the people building Web3 projects who actually want regular people, not just crypto-native users, to show up, stay, and care.</p>
<p>A Web3 consumer brand is not just a blockchain project with a nicer website. It is a product experience that earns trust from strangers, makes people feel something, and stays consistent enough that those people come back and bring others. That's a much higher bar than "we have a logo and a whitepaper." Too many projects still treat branding as a visual layer to add at the end, rather than part of the experience that earns a newcomer’s trust.</p>
<p>That gap is the opportunity. And it is also exactly where most projects are losing.</p>
<h2>Trust, consistency, and emotion: why they're one problem, not three</h2>
<p>When people talk about what separates a Web3 consumer brand from a generic crypto project, three words come up most: trust, consistency, emotion. The temptation is to treat them as separate items on a checklist. Fix the trust issue. Add some consistency. Make it feel warmer.</p>
<p>But they're not separate. They are the same problem showing up at different points in a user's journey.</p>
<p>In traditional finance, trust comes from institutions. Big buildings, government insurance, brand recognition spanning decades. Web3 projects don't have any of that. No decades of history. No government-backed insurance. No physical presence. So the brand has to do that work instead, and it has to do it fast, in the first few seconds someone lands on the page, opens the app, or sees a post.</p>
<p>If the visual identity looks inconsistent, trust takes a hit. If the product feels cold and technical, the emotional connection never forms. And if someone feels that something is off with a Web3 project, they leave. They are not coming back. <a href="https://designprotocol.substack.com/p/state-of-crypto-design">Design Protocol reports 2.1× higher user retention for protocols with high brand coherence</a>, though its linked article does not expose enough methodology to assess how that comparison was calculated. Treat it as an indicative claim, not a universal benchmark. Coherence is what trust can look like from the outside.</p>
<h2>The real reason Web3 brands don't feel like consumer brands</h2>
<p>Walk through most Web3 project pages and the pattern is obvious. Dark background. Neon gradient. Abstract 3D shape implying technology. White wordmark. The same visual language repeated across hundreds of projects until none of them look like anything at all.</p>
<p>The problem isn't the aesthetic. Dark and minimal can work. The problem is the absence of intention. These aren't creative decisions, they are category defaults. And a default is just what happens when no one has actually thought about what this specific brand needs to feel like to a real person who has never owned a crypto wallet.</p>
<p>Better user experience will not solve every barrier to Web3 adoption, but it can make unfamiliar products easier to understand and use. <a href="https://clay.global/blog/web3-design">Clay Global's overview</a> highlights clarity, transparency, and usability as ways to build user confidence, while <a href="https://forkast.news/poor-user-experience-holding-back-web3-adoption/">Forkast's analysis</a> describes confusing onboarding as a barrier for newcomers. These are design choices that can support broader adoption, not proof that visual design alone drives adoption numbers.</p>
<p>Working as a creative designer on Moon Republic Academy, a Web3 education platform, the gap between intentional brand design and default crypto design was visible in real time across the same project. The work that stood out was the work where someone had made an actual creative decision, chose a direction, resisted the first generic answer, and built something that felt like it belonged to that specific project. The work that disappeared into the feed was the work that reached for the same visual shorthand the entire industry was already using.</p>
<p>Mainstream adoption requires invisible UX, effortless onboarding, and apps with everyday value. The branding has to match that ambition. If the design signals "this is for crypto insiders only," the mainstream user is already gone before they've seen anything else.</p>
<h2>What an actual Web3 consumer brand needs from its designer</h2>
<p>This is where the conversation gets practical, especially if you're a founder building something in this space and trying to figure out who you need on the brand and design side.</p>
<p>A Web3 consumer brand needs a designer who understands that the visual system is infrastructure, not decoration. <a href="https://appear.rno1.com/insights/branding-ux-agency-web3-crypto-startups">Web3-focused branding and UX guidance from RNO1</a> emphasizes trust, technical credibility, and community identity across product touchpoints. Projects aiming for mainstream adoption cannot rely on technology alone; design has to make it approachable.</p>
<p>It needs someone who can hold consistency across surfaces, because a Web3 consumer brand is not just a website. It is social content, marketing materials, product UI, community touchpoints. Web3 brand strategy must address trust, decentralization narratives, and community identity, requirements that differ substantially from traditional SaaS or consumer brand engagements. That means the brand system has to be built to flex across all of those contexts without falling apart.</p>
<p>And it needs someone with a point of view. <a href="https://crypto.news/legacy-brands-hold-the-key-to-web3s-next-adoption-wave/">Legacy brands may help bring Web3 to mainstream audiences</a> by connecting blockchain utility to familiar experiences. The design work on a Web3 consumer brand is essentially the same translation problem: take something technical, decentralized, and unfamiliar to most people, and make it feel like something they already want to be part of. That is a creative and strategic problem as much as a visual one.</p>
<h2>The question worth asking before you brief a designer</h2>
<p>Before you start any brand or design work on a Web3 consumer project, one question cuts through most of the noise: if you stripped the name off this brand and replaced it with any competitor's, would anyone notice?</p>
<p>If the answer is no, the brand is not doing its job. It is not building recognition, not building trust, and not building the kind of emotional connection that turns a first-time user into someone who tells other people about the product.</p>
<p>That is the standard a Web3 consumer brand needs to hold itself to. Not "does this look like a crypto project?" but "does this look and feel like something that could not exist without us?"</p>
<p>That gap, between those two questions, is where the real design work happens.</p>
<hr>
<h2>Sources</h2>
<ul><li><a href="https://designprotocol.substack.com/p/state-of-crypto-design">State of Crypto Design</a> — Design Protocol</li><li><a href="https://designprotocol.substack.com/p/trust-signals-in-web3">Trust Signals in Web3</a> — Design Protocol</li><li><a href="https://clay.global/blog/web3-design">How Web3 Design Enhances Crypto Adoption and User Trust</a> — Clay Global</li><li><a href="https://forkast.news/poor-user-experience-holding-back-web3-adoption/">Poor User Experience Holding Back Web3 Adoption</a> — Forkast News</li><li><a href="https://hashedout.beehiiv.com/p/next-billion-users-web3-mainstream">The Next Billion Users</a> — Hashed Out</li><li><a href="https://appear.rno1.com/insights/branding-ux-agency-web3-crypto-startups">Brand &amp; UX Agency for Web3 and Crypto Startups</a> — RNO1</li><li><a href="https://crypto.news/legacy-brands-hold-the-key-to-web3s-next-adoption-wave/">Legacy Brands Hold the Key to Web3's Next Adoption Wave</a> — Crypto News</li></ul>`,
    tags: ["Web3", "Branding", "Brand Strategy", "User Experience"],
    status: "published",
    published_at: "2026-11-18T10:44:52.000Z",
    created_at: "2026-11-18T10:44:52.000Z",
    updated_at: "2026-11-18T10:44:52.000Z",
  },
  {
    id: "c7a21c9d-6c4f-42b0-a58f-30a21ac9c852",
    title: "Why Web3 Brands Look the Same (And What It Actually Takes to Stand Out)",
    slug: "why-web3-brands-look-the-same",
    meta_description:
      "Why do Web3 brands rely on the same neon gradients and crypto clichés? A Moon Republic Academy project shows how intentional generative AI art can make a brand distinctive.",
    cover_image_url:
      "https://cdn.builder.io/api/v1/image/assets%2Ff029e48f71974ee389ffe944b9d634a1%2Ffdf4499acd99448cbea233f1c75f20bf?format=webp&width=800&height=1200",
    cover_image_alt:
      "Dark green and gold Web3 illustration featuring cryptocurrency coins and a central token",
    body_html: `<p>There's a visual language that has quietly taken over Web3 branding, and once you've spotted it, you can't unsee it.</p>
<p>Neon gradients bleeding into deep black backgrounds. Spinning 3D coin renders. Hexagonal grid overlays that suggest technology without actually saying anything. A sans-serif wordmark set in white, tilted at a slight angle, sitting on top of all of it. It looks futuristic. It looks like every other Web3 project you've ever scrolled past.</p>
<p>That's the problem.</p>
<p>I started noticing it properly while working as a creative designer on Moon Republic Academy, a Web3 education platform. It was a team project, multiple designers, different hands on the work. And looking across what was being produced, I kept seeing people reach for the same defaults: same stock imagery, same coin renders, same visual vocabulary that the whole blockchain and crypto industry was already swimming in. The kind of output you'd get if you typed "Web3 brand design" into a prompt box, hit generate, and called it a day.</p>
<p>That became the brief I gave myself: if everybody in the category is speaking the same visual language, the only move is to refuse it entirely.</p>
<h2>The generic answer is a consumer answer</h2>
<p>Here's what I mean by that. When someone designs a brand without a point of view, without actual strategy behind it, what comes out is what any consumer would recognise as "correct." It has the right aesthetic markers. It looks like it belongs in the category. It passes a surface check.</p>
<p>But correct is not the same as good. And in Web3 specifically, correct is basically invisible.</p>
<p>Think about how most people interact with crypto projects. They're already skeptical. They've seen enough rug pulls and rebrand-and-disappear projects to be cautious about anything that doesn't immediately feel different and trustworthy. When your brand looks like a template assembled from a "blockchain starter pack" folder, you're not building trust. You're borrowing the visual history of a hundred projects that came before you, and some of those projects were outright scams. That's the baggage your design is walking into whether you planned for it or not.</p>
<p>Web3 users have different expectations from traditional web users. The best designers in the space build for two audiences at once: the crypto-native person who can tell immediately if something feels off, and the person who is brand new to blockchain and needs everything explained clearly without being talked down to. Generic neon grids do neither. They say "this is a crypto project" without giving anyone a single reason to care about this particular one.</p>
<h2>Why Web3 needs more design discipline, not less</h2>
<p>There's a thinking in some circles that because Web3 is decentralized, edgy, counter-cultural, the brand can be loose. That the technology does the talking. That design is packaging and packaging doesn't matter.</p>
<p>That thinking costs projects real users.</p>
<p>The trust gap in crypto is enormous. Every design decision, from the color palette to the layout to the way a button is labeled, is either building credibility or quietly chipping away at it. A brand that looks assembled from stock assets is not saying "we're serious." It's saying "we didn't think about this." And in a space where people are deciding whether to put actual money into your project or recommend it to someone they know, "we didn't think about this" is a death sentence.</p>
<p>Strong Web3 branding has to earn trust first, then community, then hype. Most projects are trying to do it in reverse order. They build hype with generic visuals, then wonder why retention and conversion are weak. The branding is doing real work whether you designed it intentionally or not. The question is whether it's working for you or against you.</p>
<h2>What actually happened at Moon Republic Academy</h2>
<p>The turning point on that project was a decision about imagery. The easy path was stock: someone pointing at a glowing blockchain diagram, coins floating dramatically in space, the same cut-out renders you've definitely seen before. That was the direction the work was gravitating toward from several people on the team.</p>
<p>I went a different way. I used generative AI tools to build custom visuals, but that's not really the point of the story. The point is how I prompted them. Instead of describing what a crypto brand looks like, I prompted around what this specific brand felt like. The concept of education. Access. Community. The idea of a republic, structured participation, shared knowledge, earned membership. What came back from that process looked nothing like what you'd find in a "Web3 brand assets" folder. It was weirder, more considered, more distinctly theirs.</p>
<figure><img src="https://cdn.builder.io/api/v1/image/assets%2Ff029e48f71974ee389ffe944b9d634a1%2Fd7ef5836071d45bc9fdfb7a29efcd19a?format=webp&amp;width=800&amp;height=1200" alt="Moon Republic Academy social campaign artwork with the headline Leave Broke Days Behind and a blue vintage car" loading="lazy" style="display:block;width:100%;height:auto" /><figcaption><p><em>A finished campaign visual: a specific, story-led direction instead of familiar crypto imagery.</em></p></figcaption></figure>
<p>The campaign's blue vintage car gave the idea a human, everyday setting. Rather than relying on coins and abstract technology symbols, the imagery connected the message to an expressive character and a scene people could read at a glance.</p>
<figure><img src="https://cdn.builder.io/api/v1/image/assets%2Ff029e48f71974ee389ffe944b9d634a1%2F217b26c7cea44f6bae8d4a953e9b5af0?format=webp&amp;width=800&amp;height=1200" alt="Close-up campaign image of the smiling driver inside the blue vintage car" loading="lazy" style="display:block;width:100%;height:auto" /><figcaption><p><em>A closer character view brings warmth and personality to the campaign.</em></p></figcaption></figure>
<figure><img src="https://cdn.builder.io/api/v1/image/assets%2Ff029e48f71974ee389ffe944b9d634a1%2Fc52b8a71938e4eb88636eca739ce705a?format=webp&amp;width=800&amp;height=1200" alt="Blue vintage car driving through a city street, with the driver visible through the window" loading="lazy" style="display:block;width:100%;height:auto" /><figcaption><p><em>The car and city setting create a recognizable world for the brand's visual story.</em></p></figcaption></figure>
<figure><img src="https://cdn.builder.io/api/v1/image/assets%2Ff029e48f71974ee389ffe944b9d634a1%2Fc297b48100e84aa2bb01a9bc0bd693e0?format=webp&amp;width=800&amp;height=1200" alt="Blue vintage car in motion with money in the air, part of the Moon Republic Academy campaign" loading="lazy" style="display:block;width:100%;height:auto" /><figcaption><p><em>An alternate campaign treatment uses motion and flying notes to add energy to the same visual concept.</em></p></figcaption></figure>
<p>The other designers on the team had access to the exact same tools. The difference was not the tool. It was the intent behind the prompt. It was having a point of view before touching anything.</p>
<p>That's the part people skip. They want the output without the thinking that should come before it. And AI, to its credit, will give you something fast either way. The problem is fast and correct is not the same as intentional and distinctive. One of those travels. The other gets lost in the feed.</p>
<h2>What this means for your Web3 brand or website</h2>
<p>Design in Web3 is not decoration. It is user experience, trust signal, and credibility marker all at once. If your brand looks like it was assembled from a checklist of crypto visual conventions, the problem isn't just that it looks generic. It's that it's making it structurally harder for people to understand why your project is worth their time and attention over the fifty others they saw this week.</p>
<p>A few honest questions worth sitting with before the next brand or site decision:</p>
<p>Does your visual identity communicate something specific, or does it just say "crypto"? If you swapped your name for a competitor's, would anyone notice the difference?</p>
<p>Are you designing for trust first, or for the community's internal aesthetic? Both matter. But in a space with as many credibility problems as Web3 has accumulated, trust has to come before cool.</p>
<p>Are you using AI to generate, or to realize? Generating means prompting broadly and accepting what comes back. Realizing means knowing exactly what you're trying to say, and using every tool available, AI included, to say it with precision. The first produces output. The second produces work.</p>
<p>The gap between a Web3 brand that people remember and one that disappears into the feed is not about budget. It's not even really about skill level. It's about whether someone with a genuine point of view was directing the work, or whether the work was directing itself.</p>
<p>One of those scales. The other just multiplies.</p>`,
    tags: ["Branding", "Web3", "AI", "Creative Direction"],
    status: "published",
    published_at: "2026-11-14T00:38:15.000Z",
    created_at: "2026-11-14T00:38:15.000Z",
    updated_at: "2026-11-14T00:38:15.000Z",
  },
  {
    id: "6ef1df6e-f95d-41c0-a1c6-8f4aa14f38e9",
    title: `Why Your Business Still Needs a Real Website (And Why "One-Shotting" One With AI Isn't the Shortcut You Think It Is)`,
    slug: "why-your-business-still-needs-a-real-website",
    meta_description:
      "A professional website is more than a finished-looking page. Here's why design, accessibility, SEO and human oversight matter when building with AI.",
    cover_image_url: webDesignCover.url,
    body_html: `<p>There's a conversation happening right now among small business owners and founders that goes something like this: "Why pay a designer or developer when I can just prompt an AI to build me a website in twenty minutes?"</p>
<p>It's a fair question. And the honest answer is more nuanced than either side of that argument wants to admit.</p>
<h2>A website is not a URL</h2>
<p>A lot of people think of a website as a destination, a link you can share. It's not. A website is your storefront, your handshake, your first impression, your sales rep working at 2am, and your credibility signal, all running at once, for every single visitor who lands on it.</p>
<p>Stanford's research on web credibility found that people judge whether a company is trustworthy based on its site's design more than anything else on the page. Not the copy. Not even what the business actually does. The design, judged in seconds, before the visitor has processed a word of content. That judgment happens almost instantly, a rapid, largely subconscious read on layout, typography, and color, before anyone engages with what the site is actually saying.</p>
<p>That's the part people miss when they're deciding between a website and just running their business entirely off Facebook or WhatsApp. It's not really a decision about convenience. It's a decision about what kind of first impression you're willing to let a stranger form about your business in the first two seconds, with no say in the matter.</p>
<h2>AI is not the problem. Delegating without understanding is</h2>
<p>I want to be clear about something, because this isn't an anti-AI take. Integrating AI into how you work or build is not a bad thing. I use AI tools regularly. The issue was never the tool. It's the intent and the oversight behind how it's used.</p>
<p>If you know how a website works, if you understand what good information architecture looks like, what makes a layout convert instead of confuse, what technical SEO actually does behind the scenes, then using AI to move faster is a genuinely smart call. You know what to check. You know when the output is wrong. You know what "good" looks like, so you can tell when the AI has handed you something that isn't.</p>
<p>But if you have no idea how a website works, no idea what you're looking at when the AI hands you a finished page, and no way to tell whether what you just "one-shotted" is structurally sound, accessible, fast, or discoverable on Google at all, then you haven't built a website. You've generated something that looks like one. And in that specific scenario, you'd genuinely be better off just running your business from a WhatsApp Business number or a Facebook page, because at least there you're not pretending to have something you don't actually have control over.</p>
<h2>The kitchen analogy</h2>
<p>Think about a chef. You don't throw every ingredient into one pot at once and expect something good to come out of it. Good food is sequence, technique, and judgment, applied by someone who knows what they're doing, at every stage.</p>
<p>Here's the part people don't think about: someone who has never worked in a kitchen often can't tell when food hasn't been prepared properly. It still looks like food. It might even taste fine to an untrained palate. But an investor walking through that kitchen, watching how carelessly the staff handles prep, storage, and process, isn't going to invest in that franchise. Not because the food tasted bad to them personally. Because they recognized, from experience, what careless process looks like, and they know what it predicts about everything else downstream.</p>
<p>That's exactly what happens with a website built entirely by someone who doesn't know what a website needs. It might look fine to the person who built it. It might even look fine to their friends. But to a professional, a partner, an investor, or a discerning customer, the cracks are visible immediately: broken technical SEO, inaccessible navigation, slow load times, a structure that confuses rather than guides. The person who built it often can't see those cracks, because they don't know what they're looking for. The people whose trust actually matters to the business can.</p>
<h2>What's actually happening behind a professional website</h2>
<p>A website isn't just the page people see. There's technical SEO, the structural work that determines whether Google can even find and understand your site in the first place. There's performance, how fast it loads, whether it holds up on mobile, whether it breaks under real-world conditions. There's how it's presented, the actual design decisions that signal competence or carelessness in the first few seconds. And there's the ongoing operational layer: analytics, accessibility, security, maintenance, all the background work that keeps a site functioning as a business asset instead of slowly rotting into something broken, slow, and unindexed.</p>
<p>None of that is visible in a finished-looking page. All of it is the actual difference between a site that grows a business and one that quietly undermines it.</p>
<h2>Hire the professional, especially when it matters</h2>
<p>If you're running a business you want people to take seriously, a company you want to be seen as reputable, this is exactly where you need someone who actually understands how all of this fits together. Not because AI can't help build it. Because someone needs to be the one who knows what good looks like, who can direct the tools with intent, and who can catch what's wrong before a customer, a partner, or an investor does it for you.</p>
<p>A website built with real oversight, whether that oversight comes from a professional using AI deliberately or building by hand, is still fundamentally different from one generated with none. The tool isn't the variable that matters. The judgment behind it is.</p>`,
    tags: ["Web Design", "AI", "Business"],
    status: "published",
    published_at: "2026-11-11T22:31:48.000Z",
    created_at: "2026-11-11T22:31:48.000Z",
    updated_at: "2026-11-11T22:31:48.000Z",
  },
  {
    id: "0f9f67d9-a6bb-4960-8c79-4b0aab8e0fe9",
    title: "Designing with Webflow, Framer and WordPress: My Workflow, Experience and Recommendations",
    slug: "designing-with-webflow-framer-and-wordpress",
    meta_description:
      "My website design workflow, experience with Webflow, Framer and WordPress, and recommendations for choosing the right platform for a project.",
    cover_image_url: "/framer-vs-webflow-vs-wordpress-willomarty.png",
    cover_image_alt: "Framer vs Webflow vs WordPress comparison graphic",
    cover_image_width: 1672,
    cover_image_height: 941,
    body_html: `<p>There isn't a single way to build a great website, and there certainly isn't one platform that gets everything right.</p>
<p>Over the years, I've worked with different website-building tools, each offering its own approach to translating ideas into functional digital experiences. Three platforms I've particularly worked with are Webflow, Framer and WordPress.</p>
<p>I've used Webflow for marketing and fintech websites, Framer for business websites, and WordPress for business-focused web projects. While they can sometimes achieve similar results, the experience of designing, building and managing websites with each platform is quite different.</p>
<p>For me, choosing between Webflow, Framer and WordPress isn't about which platform is the most popular or has the longest feature list. It's about understanding what a business needs, how its website will evolve, and which platform makes the most sense for the job.</p>
<p>Here's how I approach designing with these three platforms, what I've learned from using them, and what I'd recommend each one for.</p>
<h2>My approach to website design and development</h2>
<p>Before opening Webflow, Framer, WordPress or even Figma, I want to understand what the website is supposed to accomplish.</p>
<p>A website isn't simply a collection of attractive sections arranged vertically. It's a business tool, a communication channel and, often, the first meaningful interaction someone has with a brand.</p>
<p>My process generally starts with understanding the business, its audience, its offerings and what it wants visitors to do.</p>
<p>From there, I work through a few important stages.</p>
<h3>1. Understanding the business and its objectives</h3>
<p>I begin by understanding the business, its products or services, its target audience and the problems its website needs to solve.</p>
<p>A fintech company looking to communicate trust and simplify financial services doesn't need the same website experience as a creative agency showcasing its portfolio or a service business trying to generate enquiries.</p>
<p>These differences influence everything from the information architecture to the visual direction and eventual platform selection.</p>
<h3>2. Research and information architecture</h3>
<p>Once the objectives are clear, I establish how information should be organised.</p>
<p>This involves identifying the necessary pages, determining their relationships, prioritising important content and mapping out the visitor journey.</p>
<p>For a marketing website, this might mean structuring the homepage around the value proposition, services, credibility, benefits and conversion points.</p>
<p>For a more content-driven website, the architecture might need to accommodate categories, articles, searchable resources and frequently updated information.</p>
<h3>3. Visual direction and interface design</h3>
<p>With the structure established, I begin translating the brand's identity into a digital experience.</p>
<p>Typography, colours, imagery, spacing, layout and interaction patterns all contribute to how a website communicates.</p>
<p>I pay particular attention to visual consistency and hierarchy. Visitors should be able to understand what a business offers, where to find relevant information and what action to take without having to work too hard.</p>
<h3>4. Choosing the right platform</h3>
<p>This is where Webflow, Framer and WordPress come into consideration.</p>
<p>I evaluate the project's complexity, content requirements, desired interactions, maintenance expectations, available resources and the client's ability to manage the website after launch.</p>
<p>The platform should support the design and business objectives, not dictate unnecessary limitations.</p>
<h3>5. Responsive implementation and testing</h3>
<p>A website that looks impressive on a desktop but falls apart on a mobile device isn't finished.</p>
<p>I review layouts across different screen sizes, paying attention to typography, spacing, navigation, image behaviour, element positioning and content hierarchy.</p>
<p>I also check functionality, links, forms, accessibility, loading behaviour and essential SEO configurations before launch.</p>
<p>This is particularly important because responsive design isn't simply about making everything smaller. It's about making the experience work appropriately for each screen size.</p>
<h2>Designing with Webflow</h2>
<p>Webflow is one of the platforms I particularly enjoy working with, especially when a project requires considerable control over its visual presentation and responsive behaviour.</p>
<p>What makes Webflow interesting to me is the relationship between visual design and the underlying structure of a website.</p>
<p>It provides a visual development environment where designers can work with layout properties, CSS concepts, responsive breakpoints, interactions and CMS collections without having to write every line of code manually.</p>
<h3>What I like about Webflow</h3>
<p>Webflow offers a useful balance between visual freedom and structured website development.</p>
<p>Some of its strengths include:</p>
<ul><li><strong>Visual development:</strong> Working with layout properties, positioning, spacing, typography and other CSS concepts through a visual interface.</li><li><strong>Responsive breakpoints:</strong> Creating and refining layouts for different screen sizes.</li><li><strong>CMS:</strong> Managing dynamic content such as blog posts, projects, resources and other structured information.</li><li><strong>Interactions and animations:</strong> Creating engaging interactions without relying on a collection of unrelated animation tools.</li><li><strong>SEO controls:</strong> Managing page titles, meta descriptions, canonical URLs, image alt text and other important on-page SEO elements.</li><li><strong>Reusable components:</strong> Maintaining consistency across repeated sections and website elements.</li></ul>
<p>I particularly appreciate the level of control Webflow provides when translating a visual design into a responsive website.</p>
<p>It does, however, require an understanding of layout behaviour. Knowing how Flexbox, Grid, positioning, dimensions and breakpoint inheritance work makes a considerable difference to the quality of the final result.</p>
<p>I recently documented an issue I encountered with a Webflow mobile layout and how I resolved it by investigating the element's layout settings.</p>
<p>"<a href="https://willomarty.net.ng/articles/when-your-webflow-mobile-text-layout-keeps-resetting-itself">Read: When Your Webflow Mobile Text Layout Keeps Resetting Itself</a>".</p>
<h3>A project I worked on with Webflow: A fintech platform</h3>
<p>One of my Webflow-related projects involved a fintech platform.</p>
<p>The project involved working on the website's visual experience and implementation, with attention to its layout, content presentation, responsiveness and the communication of its financial products and services.</p>
<p>Fintech websites have a particular responsibility: they need to communicate information clearly while establishing credibility and trust.</p>
<p>The experience reinforced why I value having control over page structure, responsive behaviour and the presentation of complex information.</p>
<p>For this kind of project, Webflow is particularly useful because it provides a good balance between visual flexibility and content management.</p>
<h3>What I'd recommend Webflow for</h3>
<p>I'd consider Webflow for:</p>
<ul><li>Corporate and business websites.</li><li>SaaS and fintech marketing websites.</li><li>Professional service websites.</li><li>Marketing landing pages.</li><li>Portfolio websites.</li><li>Content-driven websites that benefit from structured CMS collections.</li><li>Websites requiring detailed responsive layouts and custom interactions.</li></ul>
<p>I'd particularly recommend it when the visual experience is important and the project requires more design control than a conventional template-based website might offer.</p>
<h2>Designing with Framer</h2>
<p>Framer approaches website design from a slightly different perspective.</p>
<p>Its design environment feels familiar to people who work with interface design tools, making it particularly attractive for designers who want to move from visual concepts to published websites without a complicated development workflow.</p>
<p>I've used Framer to design a marketing website for Hola Contracting, a Canada-based contracting and janitorial services business.</p>
<h3>What I like about Framer</h3>
<p>Framer makes it relatively straightforward to create visually expressive websites.</p>
<p>Some of its strengths include:</p>
<ul><li><strong>Design-first workflow:</strong> A familiar visual environment for arranging and styling website elements.</li><li><strong>Responsive layouts:</strong> Creating layouts that adapt across desktop, tablet and mobile devices.</li><li><strong>Interactions and animations:</strong> Adding motion and interactive elements to improve the experience.</li><li><strong>Components:</strong> Creating reusable design elements and maintaining consistency.</li><li><strong>CMS:</strong> Managing structured content for blogs, projects and other dynamic sections.</li><li><strong>Publishing workflow:</strong> Moving from design to a published website within the same platform.</li></ul>
<p>One of the things I appreciate about Framer is how quickly I can explore visual ideas and translate them into a polished marketing website.</p>
<p>This is particularly useful when a project needs a strong visual identity, engaging interactions and a relatively straightforward content structure.</p>
<h3>A project I worked on with Framer: Hola Contracting</h3>
<p>Hola Contracting is a Canada-based business offering contracting and janitorial-related services.</p>
<p>I designed its marketing website using Framer.</p>
<p>The objective was to give the business a professional digital presence where potential customers could understand its services, learn about the company and find a clear route to making enquiries.</p>
<p>For a service-based business, the website needs to communicate more than just what the company does.</p>
<p>It needs to establish confidence, explain its offerings and make it easy for potential customers to take the next step.</p>
<p>This influenced the way I approached the site's visual hierarchy, service presentation and overall marketing experience.</p>
<p>The project was a good example of where Framer's design-oriented workflow made sense.</p>
<p>Although the original project domain is no longer renewed, the design and project experience remain part of my work.</p>
<h3>What I'd recommend Framer for</h3>
<p>I'd consider Framer for:</p>
<ul><li>Designer and developer portfolios.</li><li>Creative agency websites.</li><li>Startup landing pages.</li><li>Marketing websites.</li><li>Personal brands.</li><li>Product launch websites.</li><li>Visually expressive websites with lightweight content requirements.</li></ul>
<p>I'd particularly recommend Framer when visual presentation, rapid iteration and a relatively straightforward publishing workflow are high priorities.</p>
<p>For larger content-heavy websites or projects requiring extensive custom integrations, I'd evaluate its capabilities and limitations more carefully before making a recommendation.</p>
<h2>Designing with WordPress</h2>
<p>WordPress is a different kind of website-building platform.</p>
<p>Unlike Webflow and Framer, which provide more integrated visual design and publishing environments, WordPress is an extensible content management system with a much broader ecosystem of themes, plugins and development options.</p>
<p>Its flexibility is one of its biggest strengths.</p>
<p>Depending on the project, WordPress can be used with the native block editor, custom themes, page builders and other development approaches.</p>
<h3>What I like about WordPress</h3>
<p>WordPress is particularly interesting when a website needs to accommodate different types of content, integrations and functionality.</p>
<p>Some of its strengths include:</p>
<ul><li><strong>Content management:</strong> Creating, organising and managing pages, posts and other content types.</li><li><strong>Extensibility:</strong> Expanding functionality through plugins and custom development.</li><li><strong>Themes and customisation:</strong> Using existing themes or building more tailored website experiences.</li><li><strong>SEO ecosystem:</strong> Access to various SEO plugins and tools for managing technical and on-page optimisation.</li><li><strong>Integrations:</strong> Connecting websites to external services, forms, analytics and other business tools.</li><li><strong>Ownership and hosting flexibility:</strong> Choosing hosting arrangements and managing the underlying WordPress installation.</li></ul>
<p>I also appreciate that WordPress can accommodate very different types of websites.</p>
<p>A simple business website and a complex publishing platform can both be built with WordPress, although their implementation requirements will be very different.</p>
<p>That flexibility also comes with responsibility.</p>
<p>Plugin quality, security updates, hosting, backups, performance optimisation and compatibility need to be managed properly.</p>
<p>A poorly maintained WordPress website can become difficult to manage, slow or vulnerable to security issues.</p>
<h3>A project I worked on with WordPress: Tutchonce</h3>
<p>I designed the Tutchonce website using WordPress.</p>
<p>The project gave me another opportunity to work with WordPress as the underlying platform for a business website.</p>
<p>What makes this experience relevant is the distinction between designing a website and selecting the technology that powers it.</p>
<p>A website still needs a coherent visual direction, logical information architecture, responsive layouts and a useful content experience, regardless of whether it's built with WordPress, Webflow or Framer.</p>
<p>WordPress provides the flexibility to approach these requirements through different themes, editing tools and extensions.</p>
<h3>What I'd recommend WordPress for</h3>
<p>I'd consider WordPress for:</p>
<ul><li>Blogs and online publications.</li><li>Content-heavy business websites.</li><li>Corporate websites.</li><li>Websites requiring extensive integrations.</li><li>Websites with complex content management requirements.</li><li>Membership and directory websites.</li><li>E-commerce projects, particularly those suited to WooCommerce.</li><li>Businesses requiring greater control over their hosting environment.</li></ul>
<p>I'd particularly recommend it when content management, extensibility and long-term flexibility are important considerations.</p>
<h2>Webflow vs Framer vs WordPress: What's the difference?</h2>
<p>Although these platforms can all be used to create professional websites, they approach website design and management differently.</p>
<p>Here's how I'd compare them from a practical design and project perspective.</p>
<div class="overflow-x-auto"><table><thead><tr><th>Consideration</th><th>Webflow</th><th>Framer</th><th>WordPress</th></tr></thead><tbody><tr><th>Design workflow</th><td>Visual development</td><td>Design-first</td><td>Theme, blocks and builders</td></tr><tr><th>Visual flexibility</th><td>High</td><td>High</td><td>Depends on implementation</td></tr><tr><th>Responsive design</th><td>Detailed breakpoint controls</td><td>Visual responsive controls</td><td>Depends on theme and implementation</td></tr><tr><th>CMS</th><td>Integrated CMS</td><td>Integrated CMS</td><td>Extensive content management</td></tr><tr><th>Interactions</th><td>Advanced visual interactions</td><td>Visual interactions and animations</td><td>Depends on plugins and development</td></tr><tr><th>SEO</th><td>Built-in controls</td><td>Built-in controls</td><td>Core features and plugins</td></tr><tr><th>Extensibility</th><td>Integrations and custom code</td><td>Integrations and custom code</td><td>Extensive plugin and development ecosystem</td></tr><tr><th>Maintenance</th><td>Platform-managed infrastructure</td><td>Platform-managed infrastructure</td><td>Hosting and installation maintenance</td></tr><tr><th>Ideal use</th><td>Marketing and CMS-driven websites</td><td>Visual marketing and creative websites</td><td>Content-heavy and extensible websites</td></tr></tbody></table></div>
<p>It's worth noting that none of these platforms automatically guarantees better SEO, faster performance or a better user experience.</p>
<p>Those outcomes depend on implementation, content quality, technical configuration, hosting and ongoing maintenance.</p>
<h2>Which platform would I recommend?</h2>
<p>If someone asked me which of the three platforms they should use, I wouldn't immediately give them a name.</p>
<p>I'd first ask what they're trying to achieve.</p>
<p>Here is how I'd approach some common scenarios.</p>
<h3>For a startup or SaaS company</h3>
<p>I'd lean towards Webflow or Framer.</p>
<p>Both can support polished marketing websites, landing pages and product communication.</p>
<p>I'd consider Webflow when the website needs more detailed CMS structures, responsive control or a larger marketing content system.</p>
<p>I'd consider Framer when the priority is a visually expressive website with a relatively straightforward content structure and fast design iteration.</p>
<h3>For a creative agency or personal brand</h3>
<p>I'd lean towards Framer or Webflow.</p>
<p>Framer is attractive for portfolios and creative websites where visual presentation and motion are important.</p>
<p>Webflow is equally capable, particularly when the website needs more structured content, custom interactions or detailed control over its layout.</p>
<h3>For a business with a blog or extensive content requirements</h3>
<p>I'd give WordPress serious consideration.</p>
<p>Its content management capabilities, plugin ecosystem and flexibility make it a strong option for businesses that publish frequently or require a more extensive publishing infrastructure.</p>
<p>Webflow can also work well for structured content, so I'd evaluate the actual publishing requirements before deciding.</p>
<h3>For an e-commerce business</h3>
<p>I'd assess the products, inventory, payment requirements, integrations and operational needs before selecting a platform.</p>
<p>WordPress with WooCommerce can be suitable for businesses that need extensive customisation and control.</p>
<p>For other projects, a dedicated commerce platform might be more appropriate.</p>
<p>The important thing is to select a platform that supports the business beyond the initial website launch.</p>
<h2>A few things I consider regardless of the platform</h2>
<p>There are certain principles I don't think should change simply because the underlying website builder changes.</p>
<h3>Responsive design should be intentional</h3>
<p>Mobile responsiveness isn't something I leave until the end.</p>
<p>I consider how content, navigation, typography and layouts will adapt across different devices throughout the design process.</p>
<h3>SEO should be part of the design process</h3>
<p>Search engine optimisation shouldn't be an afterthought.</p>
<p>Page structure, heading hierarchy, content organisation, descriptive URLs, metadata, image optimisation, internal linking and accessibility all contribute to a website's discoverability.</p>
<p>The platform provides tools, but the quality of their implementation still matters.</p>
<h3>Performance is part of the user experience</h3>
<p>Animations, images, fonts, third-party scripts and unnecessary plugins can affect loading behaviour.</p>
<p>I pay attention to how these elements are implemented because a visually impressive website should still feel responsive and accessible.</p>
<h3>The client should be able to manage their website</h3>
<p>A website shouldn't become a permanent dependency on its designer for every minor content update.</p>
<p>Where possible, I consider how the client will manage their pages, services, articles and other content after handover.</p>
<p>The best platform is also one the business can realistically maintain.</p>
<h2>Final thoughts: It's about choosing the right tool for the job</h2>
<p>Working with Webflow, Framer and WordPress has reinforced something I believe about website design: the technology is important, but it isn't the starting point.</p>
<p>A good website begins with understanding the business, its audience and what the experience needs to accomplish.</p>
<p>Webflow offers an excellent visual development environment with detailed layout control. Framer makes it easier to explore and publish visually expressive websites. WordPress provides an extensive content management and development ecosystem.</p>
<p>Each has its strengths, limitations and ideal applications.</p>
<p>I don't believe in choosing a platform simply because it's trending or because it's the one I'm most comfortable using.</p>
<p>I'd rather understand the problem, evaluate the requirements and recommend the technology that makes the most sense.</p>
<p>Ultimately, I'm not interested in just putting websites online. I'm interested in designing digital experiences that communicate clearly, work reliably and give businesses a better way to connect with their audiences.</p>
<p>If you're looking for someone to help with your next website, "<a href="https://willomarty.net.ng/#projects">explore my projects</a>" or "<a href="https://willomarty.net.ng">get in touch</a>".</p>`,
    tags: ["Web Design", "Webflow", "Framer", "WordPress"],
    status: "published",
    published_at: "2026-11-09T03:00:00.000Z",
    created_at: "2026-11-09T03:00:00.000Z",
    updated_at: "2026-11-09T03:00:00.000Z",
  },
  {
    id: "57f82616-2611-4df0-ba50-c3bcae68b568",
    title: "Why Your Webflow Mobile Text Layout Keeps Shifting (And How to Fix It)",
    seo_title: "Webflow Mobile Layout Keeps Changing? Here's the Fix",
    heading: "Why Your Webflow Mobile Text Layout Keeps Shifting (And How to Fix It)",
    slug: "when-your-webflow-mobile-text-layout-keeps-resetting-itself",
    meta_description:
      "Fix a Webflow mobile layout that keeps shifting or resetting. Learn how Block layouts, Auto sizing and fixed minimum dimensions can affect responsive text positioning.",
    cover_image_url: webflowMobileLayoutCover,
    cover_image_alt: "Illustration of text layout shifting between desktop and mobile screens",
    cover_image_width: 1536,
    cover_image_height: 1024,
    body_html: `<p>I published a site and checked it on mobile. Everything looked right: the hero text sat exactly where it should. A few hours later, I opened the same page and found it out of position again. It was already wrong when the page loaded, not after a scroll or interaction. I'd adjust it in the Designer, it would hold for a while, and then quietly reset without me touching anything.</p>
<p>When your Webflow mobile layout keeps changing like that, it can be frustrating to know where to start. I even wondered whether someone else on the team had changed it, but nobody had. In my case, switching the text container from Block to Flex stopped the problem. Understanding the sizing around it helped me think more carefully about responsive layouts.</p>
<h2>Why Your Webflow Mobile Layout Keeps Shifting</h2>
<p>There isn't one cause for every mobile layout issue. Styles set at the desktop breakpoint cascade down through tablet and mobile unless they're overridden, so an inherited width, spacing or alignment setting can have an unexpected effect on a smaller screen.</p>
<p>Fixed dimensions and minimum width or height can also keep an element larger than the available space. A parent container's size, padding or display settings affect its children, while font size, line height and text wrapping can change how much room a heading needs. Block and Flex arrange children differently, so the display setting is worth checking alongside those constraints.</p>
<h2>Understanding the Layout Problem</h2>
<p>A few details narrowed down my investigation. The issue showed up on mobile while desktop and tablet stayed in place. It happened in every mobile browser I tried, and the layout was already wrong when the page loaded. It also kept happening inside the Webflow Designer with no edits in between.</p>
<p>That made a browser-specific quirk, a later animation or a publishing issue less convincing as explanations, and pushed me toward the layout settings. Those clues don't rule out scripts, inherited styles or caching in every project, though; they're a starting point for investigation, not a universal diagnosis.</p>
<p>My hero text sat in a <strong>Block</strong> layout with width and height set to Auto and fixed pixel values for minimum width and height. Auto lets the browser calculate a dimension from the layout; a minimum still puts a floor under that calculation. On a narrow mobile viewport, a minimum width can restrict how far a container shrinks, and a minimum height can affect the space available for alignment. The parent container and its child elements all play a part.</p>
<p>Block generally follows normal document flow. Flex, on the other hand, gives a parent controls for arranging and aligning its children along an axis. I suspect the combination of layout and sizing contributed to what I saw, but I didn't isolate each setting in a controlled test, so I can't claim those minimums alone caused the reset.</p>
<h2>How I Fixed the Webflow Mobile Text Layout</h2>
<p>The change that worked for me was straightforward:</p>
<ol><li>I checked the mobile layout in the Designer and looked at the container holding the hero text.</li><li>I noted that it used Block, with Auto width and height and fixed minimum dimensions.</li><li>I changed the text container's display from Block to Flex. The issue hasn't come back since.</li></ol>
<p>That's my reported fix, not a reason to switch every Block element to Flex. Block remains useful for simple content in normal flow; Flex is helpful when you need its controls for arranging and aligning children. If you try it, check the direction, alignment and wrapping at each breakpoint, and reload the Designer to see whether the result holds.</p>
<h2>How to Prevent Webflow Mobile Layout Issues</h2>
<p>I now pay closer attention to responsive breakpoints while building, rather than treating mobile as a final adjustment. After a desktop change, I recheck tablet and both mobile views: inherited styles can affect a smaller breakpoint even when I haven't edited it directly.</p>
<p>Avoid fixed dimensions where the content needs room to adapt, and review minimum width and height against the smallest viewport you support. Inspect the parent container as well as the text element: padding, width and layout can all constrain a child. Then check font size, line height and wrapping at several viewport widths, not just one device preset.</p>
<p>Choose Block, Flex or Grid for the layout you actually need. Auto sizing and fixed minimums aren't inherently wrong, but their combination deserves testing with real content across breakpoints.</p>
<h2>Webflow Mobile Layout Troubleshooting Checklist</h2>
<ul><li>Check the affected element's display setting and how it arranges its children.</li><li>Inspect parent containers for width, padding, alignment and overflow constraints.</li><li>Review width and height values, including fixed dimensions.</li><li>Check whether minimum width or height prevents the layout from adapting.</li><li>Compare inherited and breakpoint-specific styles on desktop, tablet and mobile.</li><li>Review font size, line height and text wrapping with the actual content.</li><li>Test several mobile viewport widths and check child sizing and positioning.</li><li>Reload the Designer and verify the change holds; if the published site differs, investigate publishing and caching too.</li></ul>
<h2>Frequently Asked Questions</h2>
<h3>Why does my Webflow mobile layout keep changing?</h3>
<p>Start with inherited breakpoint styles, parent container settings and fixed or minimum dimensions. A layout may also look different as text wraps at a narrower width. If the issue appears in the Designer as well as the published site, investigate the layout there; if it appears only on the published site, check publishing, caching and scripts too.</p>
<h3>Why does my Webflow text move when I switch to mobile view?</h3>
<p>The mobile viewport gives text less room, which can change wrapping and the height of its container. Inherited spacing, alignment or positioning may also have a different effect at that width. Inspect both the text and its parent at the mobile breakpoint before changing individual offsets.</p>
<h3>Should I use Block or Flex in Webflow?</h3>
<p>Use Block when normal document flow suits the content; use Flex when you need more control over the direction, alignment or wrapping of children. Neither is automatically better for mobile. Flex helped in my particular hero layout, but the right choice depends on the structure and sizing of your own design.</p>
<h3>How do I stop text from overflowing in Webflow mobile view?</h3>
<p>Check the text element and its parents for fixed widths, minimum widths and excessive padding. Allow the container to fit the viewport, and review font size and wrapping at narrow widths. Long unbroken words or links may also need a wrapping rule; test with the actual content rather than hiding overflow without finding its cause.</p>
<h3>Why does my Webflow design look different on mobile and desktop?</h3>
<p>Different viewport widths change the space available for containers and text, while breakpoint overrides can intentionally change styling. Desktop styles also cascade down unless replaced at a smaller breakpoint. Compare the parent and child settings across views, then resize between presets to catch problems at widths you might otherwise miss.</p>
<h2>What I Took Away</h2>
<p>My fix wasn't a magic setting; it was a reminder to understand how the layout and its constraints behave together. If your Webflow text is shifting on mobile, start with the evidence and test the container rather than assuming the same fix will work everywhere.</p>
<p>For another perspective, there's a <a href="https://community.webflow.com/ask-answer/post/texts-on-my-website-returns-back-to-wrong-layout-after-a-while-M9I7JEPDg45qp4L?highlight=lvYrt80KHZtTarI">Webflow Community discussion about text returning to the wrong layout</a>. You can also explore <a href="/work/webflow-development">my Webflow website design and development work</a> or <a href="/articles">more articles on design</a>.</p>`,
    tags: ["Webflow", "Web Design", "Troubleshooting"],
    status: "published",
    published_at: "2026-11-07T14:50:00.000Z",
    created_at: "2026-11-07T14:50:00.000Z",
    updated_at: "2026-11-07T22:17:13.000Z",
  },
  {
    id: "3448cd3e-a530-458b-a42b-8cc762986b40",
    title: "Design is a process, not the result.",
    slug: "design-is-a-process-not-the-result",
    meta_description: "Design has always been about one thing for me: the process.",
    cover_image_url: designProcessCover.url,
    body_html: `<h2>Introduction</h2>
<p>Design has always been about one thing for me: the process. Growing up as an artistic kid, I was never content just admiring something beautiful, I wanted to know <em>how</em> it was made. I turned my school notebooks (even my Bible, at some point) into comic books, sketching and re-sketching until I got it just right. A close friend and I used to tear down old electronics trying to build miniature robots, sometimes to walk, sometimes to hop. Each of those two very different pursuits taught me the same thing, that the journey of creating was far more fascinating than the destination, because:</p>
<blockquote><p><em>The process of creating is where we learn what works, what doesn't, and <strong>how</strong> to make what works even better.</em></p></blockquote>
<p>That realization has stayed with me. I was never just captivated by banners, posters, or flyers, I was curious about the steps behind them. That "how" is what shaped me into the designer I am today. I take pride in the process. Yes, it's messy, it's unpredictable, but it's where the real magic happens.</p>
<p>It's not just a means to an end, it's the heartbeat of my work, and it's what keeps me inspired every single day.</p>
<p>Now, let's get into why this is even an article.</p>
<h2>Understanding the problem</h2>
<p>I see a lot of people, designers included, treat design like a magic spell: say the word, and boom, it's done. But design has never been a result, it's a process, a system for solving problems.</p>
<p>Design is how you <em>effectively</em> execute a given task. It's not a magic button.</p>
<p>You see, problems don't just appear with their own solutions in hand, just like doctors don't just hand out prescriptions to every patient that walks into the hospital. Patients have to go through a series of tests to figure out whatever ailments they might have and the best way to go about treating them.</p>
<p>There, those tests, is why I design.</p>
<p>Design doesn't just mean pushing pixels, drawing rectangles, or adding gradients and soft shadows to components. Design shows up in almost every part of our day to day lives, from our architecture to our banking systems. None of that happened with the push of a button. It took time to work, to not work, and then to get better.</p>
<p>The sooner we as designers start seeing design as a process for solving problems, the sooner the industry starts getting the respect it deserves.</p>
<h2>Exploration before execution</h2>
<p>I've had clients reach out asking for something complex done in a few hours, and I humbly decline, because:</p>
<ol><li>It goes against my mantra as a designer: good design takes time, and great design takes <em>more</em> time. I'm not about to deliver a below-par result.</li><li>They don't respect or understand what it is I actually do. They treat it like an over-the-counter medicine, where they can walk in, purchase, and leave, with no time spent understanding the ailment well enough to prescribe the right solution.</li></ol>
<p>It's in the process of designing, the exploring, testing, and revisiting, that you realize there are often better ways to go about something. That's when one problem can produce several designs, in different styles and expressions, each one still working exactly as it should.</p>
<h2>What the result leaves out</h2>
<p>Good design comes from treating it as a process of problem solving, not a result. The moment you fixate on the result, you get hasty and jump to conclusions, when two or three iterations later you could have delivered something far better. A result only shows you the answer, it hides the diagnosis, the tests, and the thinking that got you there, and that's the part actually worth paying for.</p>
<p>Remember, design, like minimalism, is an <em>iterative</em> process. It's not about getting it right the first time, it's about continuously refining it until it can't get any better. Each revision makes the design more focused, more purposeful, and more effective.</p>
<hr>
<p><em>Williams Olayemi Martins is a Visual/Creative Director, brand designer, and frontend developer. See more of his process and work at <a href="https://willomarty.net.ng"><u>willomarty.net.ng</u></a>.</em></p>`,
    tags: ["Design", "Branding"],
    status: "published",
    published_at: "2026-10-07T21:01:00.000Z",
    created_at: "2026-10-07T21:03:41.221Z",
    updated_at: "2026-10-08T09:07:25.275Z",
  },
  {
    id: "2dc9582f-428d-4212-b173-dac594a1d1bd",
    title: "Web design with Framer, Webflow & WordPress",
    slug: "web-design-framer-webflow-wordpress",
    meta_description: "[[PLACEHOLDER: notes on choosing Framer, Webflow or WordPress for a website.]]",
    cover_image_url: webDesignCover.url,
    body_html: `<p>[[PLACEHOLDER: your introduction to web design with Framer, Webflow and WordPress.]]</p><h2>Framer</h2><p>[[PLACEHOLDER: your Framer workflow and a real project example.]]</p><h2>Webflow</h2><p>[[PLACEHOLDER: your Webflow workflow and how you approach structure and content.]]</p><h2>WordPress</h2><p>[[PLACEHOLDER: your WordPress workflow and recommendations based on client needs.]]</p>`,
    tags: ["Web Design", "Framer", "Webflow", "WordPress"],
    status: "draft",
    published_at: "2026-10-07T21:00:00.000Z",
    created_at: "2026-10-07T21:03:41.221Z",
    updated_at: "2026-10-09T20:42:27.165Z",
  },
  {
    id: "84cd7308-91bb-4da5-85e5-2ff3e06ed6eb",
    title: "Beyond the logo: building a brand identity",
    slug: "beyond-the-logo-building-a-brand-identity",
    meta_description: "[[PLACEHOLDER: notes on logo design and the wider visual language of a brand.]]",
    cover_image_url: brandingCover.url,
    body_html: `<p>[[PLACEHOLDER: your perspective on logo design and branding.]]</p><h2>A mark with meaning</h2><p>[[PLACEHOLDER: how your logo design decisions connect to a brand’s story.]]</p><h2>Building the system</h2><p>[[PLACEHOLDER: your approach to typography, colour and a consistent brand identity.]]</p><h2>Identity in use</h2><p>[[PLACEHOLDER: real applications and lessons from a project you can share.]]</p>`,
    tags: ["Logo Design", "Branding"],
    status: "draft",
    published_at: "2026-10-07T20:59:00.000Z",
    created_at: "2026-10-07T21:03:41.221Z",
    updated_at: "2026-10-09T20:42:27.165Z",
  },
];

/** Newest first, ready for the archive, homepage strip and sitemap. */
export const PUBLISHED_ARTICLES: Article[] = ARTICLES.filter((a) => a.status === "published");
