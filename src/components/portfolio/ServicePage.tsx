import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SERVICE_PAGES, type ServicePageContent } from "@/data/services";
import { Nav } from "@/components/portfolio/Nav";
import { Footer } from "@/components/portfolio/Footer";
import { Breadcrumbs } from "@/components/portfolio/Breadcrumbs";
import { SectionLabel } from "@/components/portfolio/SectionLabel";
import { SITE_URL } from "@/lib/articles.shared";

export function ServicePage({ service }: { service: ServicePageContent }) {
  const canonical = `${SITE_URL}/${service.slug}`;

  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <Nav />
      <main className="pb-24 pt-24 md:pb-32 md:pt-28">
        <div className="mx-auto max-w-[1100px] px-6 md:px-10">
          <Breadcrumbs
            items={[
              { name: "Home", url: SITE_URL },
              { name: service.label, url: canonical },
            ]}
            currentPage={canonical}
          />

          <section className="mt-12 border-b border-border pb-16 md:pb-24">
            <SectionLabel>{service.label} · Lagos, Nigeria</SectionLabel>
            <h1 className="display-serif mt-7 max-w-5xl text-balance text-4xl leading-[1.08] md:text-6xl">
              {service.title}
            </h1>
            <div className="mt-8 flex max-w-3xl flex-col gap-5 text-base leading-relaxed text-foreground/75 md:text-lg">
              {service.introduction.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <a
              href="/contact"
              className="mt-9 inline-flex items-center gap-3 border border-accent-dim px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-accent-dim transition-colors hover:bg-accent hover:text-background"
            >
              {service.cta}
              <ArrowUpRight aria-hidden="true" size={15} />
            </a>
          </section>

          <section className="border-b border-border py-16 md:py-20">
            <SectionLabel>What&apos;s included</SectionLabel>
            <h2 className="display-serif mt-5 text-3xl md:text-4xl">
              A system built around the work.
            </h2>
            <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
              {service.offerings.map((offering) => (
                <article key={offering.title} className="border-t border-border pt-5">
                  <h3 className="display-serif text-2xl">{offering.title}</h3>
                  <p className="mt-3 max-w-xl leading-relaxed text-muted">{offering.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="border-b border-border py-16 md:py-20">
            <SectionLabel>Selected work</SectionLabel>
            <h2 className="display-serif mt-5 text-3xl md:text-4xl">Built for real-world use.</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {service.caseStudies.map((study) => {
                const content = (
                  <>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="display-serif text-2xl">{study.name}</h3>
                      {study.href && (
                        <ArrowUpRight aria-hidden="true" className="mt-1 shrink-0" size={18} />
                      )}
                    </div>
                    <p className="mt-4 leading-relaxed text-muted">{study.description}</p>
                  </>
                );

                return study.href ? (
                  <a
                    key={study.name}
                    href={study.href}
                    target={study.external ? "_blank" : undefined}
                    rel={study.external ? "noopener noreferrer" : undefined}
                    className="group border border-border bg-surface p-6 transition-colors hover:border-accent-dim focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  >
                    {content}
                  </a>
                ) : (
                  <article key={study.name} className="border border-border bg-surface p-6">
                    {content}
                  </article>
                );
              })}
            </div>
          </section>

          <section className="grid gap-10 border-b border-border py-16 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)] md:py-20">
            <div>
              <SectionLabel>How this works</SectionLabel>
              <h2 className="display-serif mt-5 text-3xl md:text-4xl">
                Start with the real problem.
              </h2>
            </div>
            <div className="flex flex-col gap-5 text-base leading-relaxed text-muted">
              {service.process.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section className="flex flex-col items-start justify-between gap-6 pt-12 sm:flex-row sm:items-center">
            <div>
              <SectionLabel>Make the next move</SectionLabel>
              <h2 className="display-serif mt-4 text-3xl">Have a project in mind?</h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 border border-accent-dim px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-accent-dim transition-colors hover:bg-accent hover:text-background"
            >
              {service.cta}
              <ArrowUpRight aria-hidden="true" size={15} />
            </Link>
          </section>

          <nav
            aria-label="Other services"
            className="mt-16 flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-6"
          >
            {SERVICE_PAGES.filter((item) => item.slug !== service.slug).map((item) => (
              <a
                key={item.slug}
                href={`/${item.slug}`}
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </main>
      <Footer />
    </div>
  );
}
