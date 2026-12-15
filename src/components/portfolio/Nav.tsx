import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon, Download } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/use-theme";
import { SERVICE_NAV_LINKS } from "@/data/services";

const PAGE_LINKS = [
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

const LINKS = [
  // { href: "/#experience", label: "Experience" },
  { href: "/#work", label: "Work" },
  { href: "/projects", label: "Personal projects" },
  { href: "/about#skills", label: "Skills" },
  { href: "/about#education", label: "Education" },
  { href: "/#faq", label: "FAQ" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 md:px-8 lg:px-10 min-h-16 flex items-center justify-between">
        <a href="/#hero" aria-label="Williams Olayemi Martins, home" className="shrink-0">
          <img src="https://cdn.builder.io/api/v1/image/assets%2Ff029e48f71974ee389ffe944b9d634a1%2F4888ee5509e94c989ae74721d6a98e43?format=webp&width=800&height=1200" alt="Williams Olayemi Martins" width={40} height={40} className="h-9 w-9 rounded-[30%] object-cover sm:h-10 sm:w-10" />
        </a>
        <nav className="hidden lg:flex items-center gap-3">
          {PAGE_LINKS.map((link) => <Link key={link.to} to={link.to} className="font-mono text-[11px] uppercase text-muted hover:text-accent">{link.label}</Link>)}
          {SERVICE_NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-[11px] uppercase text-muted hover:text-accent"
            >
              {link.label}
            </a>
          ))}
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted hover:text-accent transition-colors"
            >
              {l.label}
            </a>
          ))}
          <Link to="/articles" className="font-mono text-[11px] uppercase text-muted hover:text-accent">Articles</Link>
          <a
            href="/resume.pdf"
            download
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-accent-dim hover:text-accent transition-colors border border-border hover:border-accent-dim/70 px-3 py-1.5"
          >
            Résumé
            <Download size={11} className="group-hover:translate-y-0.5 transition-transform" />
          </a>
          <Button variant="ghost" size="icon"
            aria-label="Toggle theme"
            onClick={toggle}
            className="text-muted hover:text-accent transition-colors"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </Button>
        </nav>
        <div className="lg:hidden flex items-center gap-4">
          <Button variant="ghost" size="icon"
            aria-label="Toggle theme"
            onClick={toggle}
            className="text-muted hover:text-accent transition-colors"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </Button>
          <Button variant="ghost" size="icon"
            aria-label="Toggle navigation"
            className="text-foreground"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border bg-background/95 backdrop-blur-md">
          <nav className="mx-auto max-w-[1100px] px-6 py-6 flex flex-col gap-4">
            {PAGE_LINKS.map((link) => <Link key={link.to} to={link.to} onClick={() => setOpen(false)} className="font-mono text-xs uppercase text-muted hover:text-accent">{link.label}</Link>)}
            {SERVICE_NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-mono text-xs uppercase text-muted hover:text-accent"
              >
                {link.label}
              </a>
            ))}
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-mono text-xs uppercase tracking-[0.18em] text-muted hover:text-accent"
              >
                {l.label}
              </a>
            ))}
            <Link to="/articles" onClick={() => setOpen(false)} className="font-mono text-xs uppercase text-muted hover:text-accent">Articles</Link>
            <a
              href="/resume.pdf"
              download
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-accent-dim hover:text-accent border border-border hover:border-accent-dim/70 px-4 py-3"
            >
              Résumé
              <Download size={12} />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
