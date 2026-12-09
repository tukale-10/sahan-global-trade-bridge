import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { ChevronDown, Facebook, Linkedin, Mail, MapPin, Menu, Phone, Twitter, X } from "lucide-react";
import { company, corporate, sectors } from "@/data/site";

const linkCls = "font-display text-sm font-semibold text-primary hover:text-accent transition-colors";

function Dropdown({ label, items }: { label: string; items: ReactNode[] }) {
  return (
    <div className="group relative">
      <button className={`${linkCls} flex items-center gap-1 py-2`}>
        {label} <ChevronDown className="size-4" />
      </button>
      <div className="invisible absolute left-0 top-full z-50 min-w-64 rounded-md border bg-background p-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        {items}
      </div>
    </div>
  );
}

const itemCls = "block rounded px-3 py-2 text-sm text-foreground hover:bg-secondary hover:text-primary";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-background/95 shadow-sm backdrop-blur">
      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-end gap-x-5 gap-y-1 px-4 py-1.5 text-xs">
          <a href={company.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook className="size-4" /></a>
          <a href={company.social.x} target="_blank" rel="noreferrer" aria-label="X"><Twitter className="size-4" /></a>
          <a href={company.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin className="size-4" /></a>
          <a href={`mailto:${company.email}`} className="flex items-center gap-1 font-semibold"><Mail className="size-4" />{company.email}</a>
          <span className="flex items-center gap-1 font-semibold"><MapPin className="size-4" />Fatih/34093</span>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="shrink-0"><img src={company.logo} alt="Sahan Export" className="h-12 w-auto md:h-14" /></Link>
        <nav className="hidden items-center gap-6 lg:flex">
          <Link to="/" className={linkCls}>Home</Link>
          <Dropdown label="Corporate" items={corporate.map((c) => <Link key={c.to} to={c.to} className={itemCls}>{c.title}</Link>)} />
          <Dropdown label="Sectors" items={sectors.map((s) => <Link key={s.slug} to="/sectors/$slug" params={{ slug: s.slug }} className={itemCls}>{s.title}</Link>)} />
          <Link to="/services" className={linkCls}>Services</Link>
          <Dropdown label="Case Studies" items={[<Link key="finished-projects" to="/finished-projects" className={itemCls}>Finished Projects</Link>]} />
          <Link to="/contact" className={linkCls}>Contact us</Link>
        </nav>
        <Link to="/contact" className="hidden rounded-md bg-accent px-4 py-2 font-display text-sm font-bold text-accent-foreground hover:opacity-90 lg:inline-block">Have any Questions?</Link>
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <nav className="border-t px-4 pb-4 lg:hidden" onClick={() => setOpen(false)}>
          <Link to="/" className={itemCls}>Home</Link>
          <p className="px-3 pt-3 text-xs font-bold uppercase text-muted-foreground">Corporate</p>
          {corporate.map((c) => <Link key={c.to} to={c.to} className={itemCls}>{c.title}</Link>)}
          <p className="px-3 pt-3 text-xs font-bold uppercase text-muted-foreground">Sectors</p>
          {sectors.map((s) => <Link key={s.slug} to="/sectors/$slug" params={{ slug: s.slug }} className={itemCls}>{s.title}</Link>)}
          <Link to="/services" className={itemCls}>Services</Link>
          <p className="px-3 pt-3 text-xs font-bold uppercase text-muted-foreground">Case Studies</p>
          <Link to="/finished-projects" className={itemCls}>Finished Projects</Link>
          <Link to="/contact" className={itemCls}>Contact us</Link>
        </nav>
      )}
    </header>
  );
}

export function CapacityBanner() {
  return (
    <section className="bg-navy-deep text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-12 md:flex-row md:items-center">
        <div>
          <h2 className="font-display text-2xl font-bold md:text-3xl"><span className="text-accent">60,000 tons</span> export capacity per year</h2>
          <p className="mt-2 opacity-80">Sahan Export is engaged in export and import sector with its experienced staff and expert teams.</p>
        </div>
        <Link to="/contact" className="rounded-md bg-accent px-6 py-3 font-display font-bold text-accent-foreground hover:opacity-90">Contact us</Link>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="inline-block rounded bg-background p-2"><img src={company.logo} alt="Sahan Export" className="h-10 w-auto" loading="lazy" /></div>
          <p className="mt-4 text-sm opacity-80">Export, procurement and supply from Türkiye to customers worldwide since 2012.</p>
        </div>
        <div>
          <h3 className="font-display font-bold">Corporate</h3>
          <ul className="mt-3 space-y-2 text-sm opacity-90">
            {corporate.map((c) => <li key={c.to}><Link to={c.to} className="hover:text-accent">{c.title}</Link></li>)}
            <li><Link to="/services" className="hover:text-accent">Services</Link></li>
            <li><Link to="/finished-projects" className="hover:text-accent">Finished Projects</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display font-bold">Sectors</h3>
          <ul className="mt-3 space-y-2 text-sm opacity-90">{sectors.map((s) => <li key={s.slug}><Link to="/sectors/$slug" params={{ slug: s.slug }} className="hover:text-accent">{s.title}</Link></li>)}</ul>
        </div>
        <div className="space-y-3 text-sm opacity-90">
          <h3 className="font-display font-bold opacity-100">Contact</h3>
          <p className="flex gap-2"><MapPin className="size-4 shrink-0" />{company.address}</p>
          <p className="flex gap-2"><Phone className="size-4 shrink-0" /><a href="tel:+902125349344">{company.phone}</a></p>
          <p className="flex gap-2"><Mail className="size-4 shrink-0" /><a href={`mailto:${company.email}`}>{company.email}</a></p>
        </div>
      </div>
      <div className="border-t border-primary-foreground/20 py-4 text-center text-xs opacity-70">© {new Date().getFullYear()} Sahan Export LLC. All rights reserved.</div>
    </footer>
  );
}

export function PageHero({ title, subtitle }: { title: string; subtitle?: string | undefined }) {
  return (
    <section className="bg-navy-deep text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <h1 className="font-display text-3xl font-bold md:text-5xl">{title}</h1>
        {subtitle && <p className="mt-3 text-lg text-accent">{subtitle}</p>}
      </div>
    </section>
  );
}

export function Gallery({ images, alt }: { images: string[]; alt: string }) {
  if (!images.length) return null;
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
      {images.map((src, i) => (
        <img key={src} src={src} alt={`${alt} ${i + 1}`} loading={i < 3 ? "eager" : "lazy"} className="aspect-[4/3] w-full rounded-lg bg-muted object-cover" />
      ))}
    </div>
  );
}

export function meta(title: string, description: string, image?: string) {
  const m = [
    { title: `${title} | Sahan Export` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} | Sahan Export` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
  if (image) m.push({ property: "og:image", content: image }, { name: "twitter:image", content: image });
  return { meta: m };
}
