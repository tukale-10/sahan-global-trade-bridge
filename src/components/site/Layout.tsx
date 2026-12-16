import { Link, useRouterState } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { ArrowRight, ChevronDown, ChevronRight, Facebook, Linkedin, Mail, MapPin, Menu, Phone, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { company, corporate, editorialPhotos, homeSectors, sectors } from "@/data/site";
import { LightboxGallery } from "@/components/site/LightboxGallery";
import { useSiteContent } from "./ContentProvider";
import { cn } from "@/lib/utils";

const linkCls = "relative py-2 text-sm font-semibold text-foreground/80 transition-colors hover:text-primary";
const activeLinkCls = "text-primary after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-accent";

function Dropdown({ label, active, items }: { label: string; active: boolean; items: ReactNode[] }) {
  return (
    <div className="group relative">
      <button type="button" className={cn(linkCls, "flex items-center gap-1", active && activeLinkCls)}>
        {label} <ChevronDown className="size-3.5 opacity-70 transition-transform group-hover:rotate-180" />
      </button>
      <div className="invisible absolute left-0 top-full z-50 w-80 translate-y-1 rounded-2xl border bg-background/98 p-2.5 opacity-0 shadow-xl backdrop-blur-md transition duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
        {items}
      </div>
    </div>
  );
}

const itemCls = "block rounded-xl px-3.5 py-2.5 transition hover:bg-secondary";
const mobileItemCls = "flex min-h-11 items-center rounded-lg px-3.5 py-2.5 text-sm font-medium text-foreground/85 transition hover:bg-secondary hover:text-primary";

function MobileGroup({ label, defaultOpen, children }: { label: string; defaultOpen: boolean; children: ReactNode }) {
  const [expanded, setExpanded] = useState(defaultOpen);
  return (
    <div>
      <button type="button" aria-expanded={expanded} onClick={() => setExpanded(v => !v)} className={cn(mobileItemCls, "w-full justify-between font-semibold")}>
        {label}<ChevronDown className={cn("size-4 opacity-70 transition-transform", expanded && "rotate-180")} />
      </button>
      {expanded && <div className="ml-3 flex flex-col gap-0.5 border-l-2 border-accent/40 pl-2">{children}</div>}
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const menu = useSiteContent().menu_items;
  const renderLink = (row: typeof menu[number], mobile = false) => <Link key={row.id} to={row.payload["path"]} className={cn(mobile ? mobileItemCls : linkCls, pathname === row.payload["path"] && activeLinkCls)}>{row.payload["label"]}</Link>;
  const topItems = menu.filter(r => !r.payload["parentId"]);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="bg-navy-deep text-primary-foreground/85">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-0.5 text-xs">
          <span className="hidden items-center gap-1.5 sm:flex">
            <MapPin className="size-3.5 text-accent" />
            Istanbul, Türkiye · Global Export &amp; Procurement
          </span>
          <div className="ml-auto flex items-center gap-3">
            <a href="tel:+902125349344" className="hidden items-center gap-1.5 font-medium transition hover:text-accent md:flex">
              <Phone className="size-3.5 text-accent" />{company.phone}
            </a>
            <a href={`mailto:${company.email}`} className="flex min-h-9 items-center gap-1.5 font-medium transition hover:text-accent">
              <Mail className="size-3.5 text-accent" />{company.email}
            </a>
            <div className="flex items-center border-l border-primary-foreground/20 pl-1.5">
              <a href={company.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="flex size-9 items-center justify-center transition hover:text-accent"><Facebook className="size-3.5" /></a>
              <a href={company.social.x} target="_blank" rel="noreferrer" aria-label="X" className="flex size-9 items-center justify-center transition hover:text-accent"><Twitter className="size-3.5" /></a>
              <a href={company.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="flex size-9 items-center justify-center transition hover:text-accent"><Linkedin className="size-3.5" /></a>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="shrink-0"><img src={company.logo} alt="Sahan Export" className="h-11 w-auto md:h-13" /></Link>
        <nav className="hidden items-center gap-5 xl:flex">
          {topItems.map(row => {
            const children = menu.filter(r => r.payload["parentId"] === row.id);
            return children.length ? <Dropdown key={row.id} label={row.payload["label"]} active={children.some(r => r.payload["path"] === pathname)} items={children.map(child => <Link key={child.id} to={child.payload["path"]} className={itemCls}>{child.payload["label"]}</Link>)} /> : renderLink(row);
          })}
        </nav>
        <div className="flex items-center gap-3">
          <Button asChild className="hidden bg-accent font-display font-bold text-accent-foreground shadow-sm hover:bg-accent/90 xl:inline-flex">
            <Link to="/contact">Have any Questions? <ArrowRight className="ml-1 size-4" /></Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="size-11 shrink-0 xl:hidden" aria-label="Menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="h-dvh w-80 max-w-[calc(100vw-1rem)] overflow-y-auto overscroll-contain pb-[max(1.5rem,env(safe-area-inset-bottom))]">
              <SheetHeader className="border-b pb-4 text-left">
                <SheetTitle><img src={company.logo} alt="Sahan Export" className="h-10 w-auto" /></SheetTitle>
              </SheetHeader>
              <nav className="mt-4 flex flex-col gap-1" onClick={(e) => { if ((e.target as HTMLElement).closest("a")) setOpen(false); }}>
                {topItems.map(row => {const children = menu.filter(r => r.payload["parentId"] === row.id); return children.length ? <MobileGroup key={row.id} label={row.payload["label"]} defaultOpen={children.some(c => c.payload["path"] === pathname)}>{children.map(child => renderLink(child, true))}</MobileGroup> : renderLink(row, true);})}
              </nav>
              <div className="mt-6 space-y-2.5 border-t pt-5 text-xs text-muted-foreground">
                <a href="tel:+902125349344" className="flex items-center gap-2 font-semibold text-primary"><Phone className="size-3.5 text-accent" />{company.phone}</a>
                <a href={`mailto:${company.email}`} className="flex items-center gap-2 font-semibold text-primary"><Mail className="size-3.5 text-accent" />{company.email}</a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

export function CapacityBanner() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep text-primary-foreground">
      <img src={editorialPhotos.logistics} alt="Export logistics facility" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep/95 via-navy-deep/85 to-navy-deep/70" />
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 py-16 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Global Supply Capacity</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            <span className="text-accent">60,000 tons</span> export capacity per year
          </h2>
          <p className="mt-3 text-base text-primary-foreground/80">
            Sahan Export is engaged in export and import sector with its experienced staff and expert teams.
          </p>
        </div>
        <Button asChild size="lg" className="bg-accent px-7 font-display font-bold text-accent-foreground shadow-lg hover:bg-accent/90">
          <Link to="/contact">Contact us <ArrowRight className="ml-1.5 size-4" /></Link>
        </Button>
      </div>
    </section>
  );
}

export function Footer() {
  const sectors = useSiteContent().sectors.map(r => r.payload) as typeof import("@/data/site").sectors;
  return (
    <footer className="border-t border-primary-foreground/10 bg-navy-deep text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 md:py-16 lg:grid-cols-4">
        <div className="md:col-span-1">
          <div className="inline-block rounded-lg bg-background p-2.5 shadow-sm"><img src={company.logo} alt="Sahan Export" className="h-9 w-auto" loading="lazy" /></div>
          <p className="mt-4 text-sm leading-relaxed text-primary-foreground/75">Export, procurement and supply from Türkiye to customers worldwide since 2012.</p>
          <div className="mt-5 flex items-center gap-3">
            <a href={company.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="flex size-10 items-center justify-center rounded-full bg-primary-foreground/10 transition hover:bg-accent hover:text-accent-foreground"><Facebook className="size-4" /></a>
            <a href={company.social.x} target="_blank" rel="noreferrer" aria-label="X" className="flex size-10 items-center justify-center rounded-full bg-primary-foreground/10 transition hover:bg-accent hover:text-accent-foreground"><Twitter className="size-4" /></a>
            <a href={company.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="flex size-10 items-center justify-center rounded-full bg-primary-foreground/10 transition hover:bg-accent hover:text-accent-foreground"><Linkedin className="size-4" /></a>
          </div>
        </div>
        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-accent">Corporate</h3>
          <ul className="mt-2 text-sm text-primary-foreground/80">
            {corporate.map((c) => <li key={c.to}><Link to={c.to} className="inline-block py-1.5 hover:text-accent">{c.title}</Link></li>)}
            <li><Link to="/services" className="inline-block py-1.5 hover:text-accent">Services</Link></li>
            <li><Link to="/track-record" className="inline-block py-1.5 hover:text-accent">Track Record</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-accent">Sectors</h3>
          <ul className="mt-2 text-sm text-primary-foreground/80">{sectors.map((s) => <li key={s.slug}><Link to="/sectors/$slug" params={{ slug: s.slug }} className="inline-block py-1.5 hover:text-accent">{s.title}</Link></li>)}</ul>
        </div>
        <div className="min-w-0 space-y-3 text-sm text-primary-foreground/80">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-accent">Contact</h3>
          <p className="flex gap-2.5 leading-relaxed"><MapPin className="mt-0.5 size-4 shrink-0 text-accent" />{company.address}</p>
          <p className="flex items-center gap-2.5"><Phone className="size-4 shrink-0 text-accent" /><a href="tel:+902125349344" className="inline-block py-1.5 hover:text-accent">{company.phone}</a></p>
          <p className="flex items-center gap-2.5"><Mail className="size-4 shrink-0 text-accent" /><a href={`mailto:${company.email}`} className="min-w-0 break-all py-1.5 hover:text-accent">{company.email}</a></p>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 py-5 text-center text-xs text-primary-foreground/60">© {new Date().getFullYear()} Sahan Export LLC. All rights reserved.</div>
    </footer>
  );
}

export function PageHero({
  title,
  subtitle,
  image,
  eyebrow,
  parent,
}: {
  title: string;
  subtitle?: string | undefined;
  image?: string | undefined;
  eyebrow?: string | undefined;
  parent?: { label: string; to: string } | undefined;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-primary-foreground/10 bg-navy-deep text-primary-foreground">
      <img src={image ?? editorialPhotos.heroPort} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-35" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep/95 via-navy-deep/85 to-navy-deep/55" />
      <div className="mx-auto max-w-7xl px-4 py-12 md:py-24">
        <div className="flex flex-wrap items-center gap-x-2 text-xs font-medium text-primary-foreground/70">
          <Link to="/" className="py-2 transition hover:text-accent">Home</Link>
          {parent && (
            <>
              <ChevronRight className="size-3.5" />
              <Link to={parent.to} className="py-2 transition hover:text-accent">{parent.label}</Link>
            </>
          )}
          <ChevronRight className="size-3.5" />
          <span className="py-2 text-accent">{title}</span>
        </div>
        {eyebrow && <p className="mt-5 text-xs font-bold uppercase tracking-[0.22em] text-accent">{eyebrow}</p>}
        <h1 className={cn("max-w-3xl break-words font-display text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl", eyebrow ? "mt-2" : "mt-4")}>{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/85 md:text-lg">{subtitle}</p>}
      </div>
    </section>
  );
}

export function Gallery({ images, alt }: { images: string[]; alt: string }) {
  return <LightboxGallery images={images} alt={alt} />;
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
