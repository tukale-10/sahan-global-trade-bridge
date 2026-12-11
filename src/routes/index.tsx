import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  Compass,
  Eye,
  Handshake,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CoreServicesSection, ProcessSection, StartInquirySection, WhySahanSection } from "@/components/site/HomeSections";
import { useSiteContent } from "@/components/site/ContentProvider";
import { aboutImg, corporate, editorialPhotos, heroImage, homeSectors, partners, trackRecord, values } from "@/data/site";
import { meta } from "@/components/site/Layout";

const corporateIcons = [Building2, Compass, Sparkles, Award] as const;
const valueIcons = [Handshake, Eye, ShieldCheck] as const;

export const Route = createFileRoute("/")({
  head: () => meta("Export and Procurement Consultants", "Sahan Export has over 14 years of experience delivering critical supplies to developing nations. Experts in tendering and supply contracts worldwide.", heroImage),
  component: Index,
});

function Index() {
  const content = useSiteContent();
  const hero = content.site_headlines.find(r => r.id === "hero")?.payload;
  const homeSectors = content.sectors.map(r => r.payload) as typeof import("@/data/site").homeSectors;
  const trackRecord = content.projects.map(r => r.payload) as (typeof import("@/data/site").trackRecord[number] & {image?:string})[];
  const featuredProjects = trackRecord.slice(0, 3);
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-deep text-primary-foreground">
        <img src={hero?.["image"] || editorialPhotos.heroPort} alt="Container ship docked at Istanbul maritime terminal" fetchPriority="high" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep/95 via-navy-deep/75 to-navy-deep/35" />
        <div className="mx-auto max-w-7xl px-4 pb-24 pt-12 sm:pt-20 md:pb-36 md:pt-32">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent backdrop-blur-sm">
            {hero?.["eyebrow"] || "Istanbul, Türkiye · Since 2012"}
          </p>
          <h1 className="mt-6 max-w-4xl font-display text-[clamp(2rem,10vw,3rem)] font-extrabold leading-[1.06] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            {hero?.["title"] || "Export and Procurement Consultants"}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-primary-foreground/85 sm:text-lg md:text-xl">
            {hero?.["description"]}
          </p>
          <div className="mt-7 grid gap-3 sm:mt-9 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
            <Button asChild size="lg" className="bg-accent px-7 font-display text-base font-bold text-accent-foreground shadow-lg hover:bg-accent/90">
              <Link to="/contact">Contact Us <ArrowRight className="ml-1.5 size-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 bg-primary-foreground/10 px-7 font-display text-base font-semibold text-primary-foreground backdrop-blur-sm hover:bg-primary-foreground/20 hover:text-primary-foreground">
              <Link to="/track-record">View Track Record</Link>
            </Button>
          </div>
          <div className="mt-8 grid max-w-2xl grid-cols-3 gap-2 border-t border-primary-foreground/15 pt-6 sm:mt-14 sm:gap-6">
            <div><p className="whitespace-nowrap font-display text-base font-extrabold text-accent sm:text-2xl md:text-3xl">14+ Yrs</p><p className="mt-1 text-xs leading-snug text-primary-foreground/80">Global Trade Experience</p></div>
            <div className="border-l border-primary-foreground/15 pl-2 sm:pl-6"><p className="whitespace-nowrap font-display text-base font-extrabold text-accent sm:text-2xl md:text-3xl">60,000 t</p><p className="mt-1 text-xs leading-snug text-primary-foreground/80">Annual Export Capacity</p></div>
            <div className="border-l border-primary-foreground/15 pl-2 sm:pl-6"><p className="whitespace-nowrap font-display text-base font-extrabold text-accent sm:text-2xl md:text-3xl">6 Sectors</p><p className="mt-1 text-xs leading-snug text-primary-foreground/80">End-to-End Supply Chain</p></div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-14 grid max-w-7xl gap-4 px-4 sm:grid-cols-2 lg:grid-cols-4">
        {corporate.map((c, idx) => {
          const Icon = corporateIcons[idx] ?? Building2;
          return (
            <Link key={c.to} to={c.to} className="group flex flex-col justify-between rounded-2xl border bg-card p-6 shadow-md transition duration-200 hover:-translate-y-1 hover:border-accent/60 hover:shadow-xl">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary/8 text-primary transition group-hover:bg-accent group-hover:text-accent-foreground">
                    <Icon className="size-5" />
                  </span>
                  <ArrowUpRight className="size-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-primary">{c.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{c.summary}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-accent">
                Know More <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          );
        })}
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 lg:gap-14 py-16 md:py-24 lg:grid-cols-2">
        <div className="grid grid-cols-12 gap-4">
          <img src={editorialPhotos.consulting} alt="Sahan Export trade consultancy in Istanbul" loading="lazy" className="col-span-12 aspect-[16/10] w-full rounded-2xl object-cover shadow-lg" />
          <img src={aboutImg} alt="Sahan Export team" loading="lazy" className="col-span-7 aspect-[4/3] w-full rounded-2xl border bg-card object-cover shadow-md" />
          <img src={heroImage} alt="Maritime container shipping" loading="lazy" className="col-span-5 aspect-[4/3] w-full rounded-2xl object-cover shadow-md" />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">About Us</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-primary md:text-4xl">Who we are?</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">SAHAN Export LLC was founded in 23/08/2012, registered under the Turkish commercial registry No. 831553, and tax No. 7390498550, which is based at Istanbul TURKEY.</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">SAHAN is an export/import, procurement and supply company with professional sourcing, consulting and logistic capabilities, delivering a complete single source procurement and export solutions to its customers worldwide.</p>
          <div className="mt-6 grid gap-3 rounded-2xl border bg-secondary/50 p-4 min-[360px]:grid-cols-3">
            <div><p className="font-display text-lg font-extrabold text-primary">2012</p><p className="text-xs text-muted-foreground">Founded</p></div>
            <div className="border-t pt-3 min-[360px]:border-t-0 min-[360px]:border-l min-[360px]:pt-0 min-[360px]:pl-3"><p className="font-display text-lg font-extrabold text-primary">831553</p><p className="text-xs text-muted-foreground">Registry No.</p></div>
            <div className="border-t pt-3 min-[360px]:border-t-0 min-[360px]:border-l min-[360px]:pt-0 min-[360px]:pl-3"><p className="font-display text-lg font-extrabold text-primary">Istanbul</p><p className="text-xs text-muted-foreground">Headquarters</p></div>
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <Button asChild size="lg" className="font-display font-bold">
              <Link to="/about">About More <ArrowRight className="ml-1.5 size-4" /></Link>
            </Button>
            <a href="tel:+902125349344" className="inline-flex items-center gap-2.5 rounded-xl border bg-secondary/60 px-4 py-2.5 font-display text-sm font-bold text-primary transition hover:border-accent">
              <Phone className="size-4 text-accent" />+90 212 5349344
            </a>
          </div>
          <h3 className="mt-10 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">Our Company Values</h3>
          <div className="mt-3.5 grid gap-3.5 sm:grid-cols-3">
            {values.map((v, i) => {
              const Icon = valueIcons[i] ?? ShieldCheck;
              return (
                <div key={v.title} className="rounded-xl border bg-card p-4 shadow-xs">
                  <span className="inline-flex size-9 items-center justify-center rounded-lg bg-accent/15 text-accent">
                    <Icon className="size-4" />
                  </span>
                  <p className="mt-3 font-display text-sm font-bold text-primary">{v.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{v.summary}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CoreServicesSection />

      <section className="bg-secondary/70 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Core Industries</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-primary md:text-4xl">Key Sectors</h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                Six specialized supply verticals backed by direct partnerships with leading Turkish manufacturers.
              </p>
            </div>
            <Button asChild variant="outline" className="font-display font-semibold">
              <Link to="/services">Explore Our Services <ArrowRight className="ml-1.5 size-4" /></Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {homeSectors.map((s, idx) => (
              <Link key={s.slug} to="/sectors/$slug" params={{ slug: s.slug }} className="group relative overflow-hidden rounded-2xl border bg-navy-deep shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <img src={s.img} alt={s.title} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/45 to-navy-deep/10" />
                <span className="absolute left-5 top-5 rounded-full bg-navy-deep/75 px-3 py-1 font-display text-xs font-bold tracking-wider text-accent backdrop-blur-sm">
                  0{idx + 1}
                </span>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6 text-primary-foreground">
                  <div>
                    <h3 className="font-display text-xl font-bold leading-snug">{s.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-primary-foreground/80">{s.summary}</p>
                  </div>
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground transition group-hover:scale-110">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection />

      <section className="relative isolate overflow-hidden bg-navy-deep py-16 md:py-24 text-primary-foreground">
        <img src={editorialPhotos.projects} alt="Completed international infrastructure projects" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-deep/90 via-navy-deep/85 to-navy-deep" />
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Completed Work</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight md:text-4xl">Track Record</h2>
              <p className="mt-3 text-base leading-relaxed text-primary-foreground/75">
                Selected public and private supply contracts delivered across Somalia and Ethiopia.
              </p>
            </div>
            <Button asChild className="bg-accent font-display font-bold text-accent-foreground hover:bg-accent/90">
              <Link to="/track-record">All 7 Completed Projects <ArrowRight className="ml-1.5 size-4" /></Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredProjects.map((proj) => (
              <Link
                key={proj.title}
                to="/track-record"
                className="group overflow-hidden rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-accent/60"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={proj.image || editorialPhotos[proj.photo]}
                    alt={proj.title}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-navy-deep/85 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-accent backdrop-blur-sm">
                    {proj.category}
                  </span>
                </div>
                <div className="p-6">
                  <p className="flex items-center gap-1.5 text-xs font-medium text-primary-foreground/70">
                    <MapPin className="size-3.5 text-accent" />
                    {proj.location}
                  </p>
                  <h3 className="mt-2.5 font-display text-lg font-bold leading-snug group-hover:text-accent">{proj.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-primary-foreground/75">{proj.details[0]}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <WhySahanSection />

      <section className="overflow-hidden border-b py-20">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Trusted Relationships</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-primary md:text-4xl">Our Partners</h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm text-muted-foreground">
            Long-standing commercial relationships with banks, telecom operators, utilities, and industrial groups.
          </p>
        </div>
        <div className="mask-fade-x relative mt-10 overflow-hidden">
          <div className="flex w-max animate-marquee items-center gap-6 px-6">
            {[...partners, ...partners].map((p, idx) => (
              <div key={`${p.name}-${idx}`} className="flex h-22 w-44 shrink-0 items-center justify-center rounded-2xl border bg-card p-4 shadow-xs">
                <img src={p.img} alt={p.name} loading="lazy" className="max-h-14 w-auto max-w-full object-contain" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <StartInquirySection />
    </>
  );
}
