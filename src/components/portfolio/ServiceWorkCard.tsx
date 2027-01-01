import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { ServiceCaseStudy } from "@/data/services";

export function ServiceWorkCard({ study }: { study: ServiceCaseStudy }) {
  const body = (
    <>
      <div className="aspect-square overflow-hidden border border-border bg-surface">
        <img
          src={study.image}
          alt={study.imageAlt}
          width={900}
          height={900}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <div className="mt-5 flex items-start justify-between gap-3">
        <h3 className="display-serif text-2xl text-foreground transition-colors group-hover:text-accent">
          {study.name}
        </h3>
        <ArrowUpRight size={18} className="mt-1 shrink-0 text-accent" />
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted">{study.summary}</p>
    </>
  );

  const className =
    "group block h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

  if (study.external && study.href) {
    return (
      <a href={study.href} target="_blank" rel="noopener noreferrer" className={className}>
        {body}
      </a>
    );
  }

  if (study.caseStudySlug) {
    return (
      <Link to="/work/$slug" params={{ slug: study.caseStudySlug }} className={className}>
        {body}
      </Link>
    );
  }

  return <article className="group h-full">{body}</article>;
}
