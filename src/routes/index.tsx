import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, CheckCircle2, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { aboutImg, corporate, editorialPhotos, finishedProjects, heroImage, homeSectors, partners, talkImg, values } from "@/data/site";
import { meta } from "@/components/site/Layout";

export const Route = createFileRoute("/")({
  head: () => meta("Export and Procurement Consultants", "Sahan Export has over 14 years of experience delivering critical supplies to developing nations. Experts in tendering and supply contracts worldwide.", heroImage),
  component: Index,
});

function Index() {
  const featuredProjects = finishedProjects.slice(0, 3);
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-deep text-primary-foreground">
        <img src={editorialPhotos.heroPort} alt="Container ship docked at Istanbul maritime terminal" fetchPriority="high" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep/95 via-navy-deep/75 to-navy-deep/35" />
        <div className="mx-auto max-w-7xl px-4 pb-28 pt-24 md:pb-36 md:pt-32">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent backdrop-blur-sm">
            Istanbul, Türkiye · Since 2012
          </p>
          <h1 className="mt-6 max-w-4xl font-display text-5xl font-extrabold leading-[1.06] tracking-tight md:text-6xl lg:text-7xl">
            Export and <span className="text-accent">Procurement</span> Consultants
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/85 md:text-xl">
            Sahan Export have over 14 years of experience for delivering critical supplies to developing nations. We are experts in tendering and the completion of supply of contracts across the globe.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button asChild size="lg" className="bg-accent px-7 font-display text-base font-bold text-accent-foreground shadow-lg hover:bg-accent/90">
              <Link to="/contact">Contact Us <ArrowRight className="ml-1.5 size-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 bg-primary-foreground/10 px-7 font-display text-base font-semibold text-primary-foreground backdrop-blur-sm hover:bg-primary-foreground/20 hover:text-primary-foreground">
              <Link to="/finished-projects">View Track Record</Link>
            </Button>
          </div>
          <div className="mt-14 grid max-w-2xl grid-cols-3 gap-4 border-t border-primary-foreground/15 pt-7 sm:gap-6">
            <div><p className="whitespace-nowrap font-display text-xl font-extrabold text-accent sm:text-2xl md:text-3xl">14+ Yrs</p><p className="mt-1 text-xs text-primary-foreground/75">Global Trade Experience</p></div>
            <div><p className="whitespace-nowrap font-display text-xl font-extrabold text-accent sm:text-2xl md:text-3xl">60,000 t</p><p className="mt-1 text-xs text-primary-foreground/75">Annual Export Capacity</p></div>
            <div><p className="whitespace-nowrap font-display text-xl font-extrabold text-accent sm:text-2xl md:text-3xl">6 Sectors</p><p className="mt-1 text-xs text-primary-foreground/75">End-to-End Supply Chain</p></div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-14 grid max-w-7xl grid-cols-2 gap-4 px-4 md:grid-cols-4">
        {corporate.map((c) => (
          <Link key={c.to} to={c.to} className="group flex flex-col items-start rounded-2xl border bg-card p-6 shadow-md transition duration-200 hover:-translate-y-1 hover:border-accent/60 hover:shadow-xl">
            <div className="flex w-full items-center justify-between">
              <img src={c.img} alt="" className="h-12 w-12 object-contain" />
              <ArrowUpRight className="size-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
            </div>
            <h3 className="mt-4 font-display text-base font-bold text-primary md:text-lg">{c.title}</h3>
            <span className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-accent">Know More</span>
          </Link>
        ))}
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-24 lg:grid-cols-2">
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
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <Button asChild size="lg" className="font-display font-bold">
              <Link to="/about">About More <ArrowRight className="ml-1.5 size-4" /></Link>
            </Button>
            <a href="tel:+902125349344" className="inline-flex items-center gap-2.5 rounded-xl border bg-secondary/60 px-4 py-2.5 font-display text-sm font-bold text-primary transition hover:border-accent">
              <Phone className="size-4 text-accent" />+90 212 5349344
            </a>
          </div>
          <h3 className="mt-10 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">Our Company Values</h3>
          <div className="mt-3.5 grid grid-cols-3 gap-3.5">
            {values.map((v) => (
              <div key={v.title} className="rounded-xl border bg-secondary/70 p-4 text-center">
                <img src={v.img} alt="" loading="lazy" className="mx-auto h-11 w-11 object-contain" />
                <p className="mt-2 font-display text-sm font-bold text-primary">{v.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary/70 py-24">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Core Industries</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-primary md:text-4xl">Key Sectors</h2>
            </div>
            <Button asChild variant="outline" className="font-display font-semibold">
              <Link to="/services">Explore Our Services <ArrowRight className="ml-1.5 size-4" /></Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {homeSectors.map((s) => (
              <Link key={s.slug} to="/sectors/$slug" params={{ slug: s.slug }} className="group relative overflow-hidden rounded-2xl border bg-navy-deep shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <img src={s.img} alt={s.title} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6 text-primary-foreground">
                  <h3 className="font-display text-xl font-bold leading-snug">{s.title}</h3>
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground transition group-hover:scale-110">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-navy-deep py-24 text-primary-foreground">
        <img src={editorialPhotos.projects} alt="Completed international infrastructure projects" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-deep/90 via-navy-deep/85 to-navy-deep" />
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Proven Track Record</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight md:text-4xl">Finished Projects</h2>
            </div>
            <Button asChild className="bg-accent font-display font-bold text-accent-foreground hover:bg-accent/90">
              <Link to="/finished-projects">All 7 Completed Projects <ArrowRight className="ml-1.5 size-4" /></Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredProjects.map((proj) => (
              <div key={proj.title} className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-6 backdrop-blur-sm">
                <CheckCircle2 className="size-6 text-accent" />
                <h3 className="mt-4 font-display text-lg font-bold">{proj.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-primary-foreground/75">{proj.details[0]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden border-b py-20">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Trusted Relationships</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-primary md:text-4xl">Our Partners</h2>
        </div>
        <div className="mt-10 flex w-max animate-marquee items-center gap-12 px-6">
          {[...partners, ...partners].map((p, idx) => (
            <div key={`${p.name}-${idx}`} className="flex h-20 w-36 shrink-0 items-center justify-center rounded-xl border bg-card p-3 shadow-xs">
              <img src={p.img} alt={p.name} loading="lazy" className="max-h-14 w-auto object-contain" />
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-24 md:grid-cols-2">
        <img src={talkImg} alt="Import export operations" loading="lazy" className="aspect-[16/10] w-full rounded-2xl object-cover shadow-lg" />
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Start Your Order</p>
          <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-primary">Convinced?</h2>
          <p className="mt-3 text-lg text-muted-foreground">Well, let’s have a talk then.</p>
          <Button asChild size="lg" className="mt-7 bg-accent px-8 font-display font-bold text-accent-foreground shadow-md hover:bg-accent/90">
            <Link to="/contact">Contact Us <ArrowRight className="ml-1.5 size-4" /></Link>
          </Button>
        </div>
      </section>
    </>
  );
}
