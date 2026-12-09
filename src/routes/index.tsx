import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { aboutImg, corporate, heroImage, homeSectors, partners, talkImg, values } from "@/data/site";
import { meta } from "@/components/site/Layout";

export const Route = createFileRoute("/")({
  head: () => meta("Export and Procurement Consultants", "Sahan Export has over 14 years of experience delivering critical supplies to developing nations. Experts in tendering and supply contracts worldwide.", heroImage),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img src={heroImage} alt="Container ship at port" fetchPriority="high" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-navy-deep/70" />
        <div className="mx-auto max-w-7xl px-4 py-28 text-primary-foreground md:py-40">
          <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-tight md:text-6xl">Export and <span className="text-accent">Procurement</span> Consultants</h1>
          <p className="mt-6 max-w-2xl text-lg opacity-90">Sahan Export have over 14 years of experience for delivering critical supplies to developing nations. We are experts in tendering and the completion of supply of contracts across the globe.</p>
          <Link to="/contact" className="mt-8 inline-block rounded-md bg-accent px-7 py-3 font-display font-bold text-accent-foreground hover:opacity-90">Contact Us</Link>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-12 grid max-w-7xl grid-cols-2 gap-4 px-4 md:grid-cols-4">
        {corporate.map((c) => (
          <Link key={c.to} to={c.to} className="group rounded-lg border bg-background p-6 text-center shadow-md transition hover:-translate-y-1">
            <img src={c.img} alt="" className="mx-auto h-16 w-16 object-contain" />
            <h3 className="mt-3 font-display font-bold text-primary">{c.title}</h3>
            <span className="mt-2 inline-block text-sm font-semibold text-accent">Know More →</span>
          </Link>
        ))}
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 md:grid-cols-2">
        <img src={aboutImg} alt="Sahan Export team" loading="lazy" className="w-full rounded-lg" />
        <div>
          <p className="font-display font-bold uppercase tracking-wider text-accent">About Us</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-primary md:text-4xl">Who we are?</h2>
          <p className="mt-5 text-muted-foreground">SAHAN Export LLC was founded in 23/08/2012, registered under the Turkish commercial registry No. 831553, and tax No. 7390498550, which is based at Istanbul TURKEY.</p>
          <p className="mt-4 text-muted-foreground">SAHAN is an export/import, procurement and supply company with professional sourcing, consulting and logistic capabilities, delivering a complete single source procurement and export solutions to its customers worldwide.</p>
          <div className="mt-6 flex flex-wrap items-center gap-6">
            <Link to="/about" className="rounded-md bg-primary px-6 py-3 font-display font-bold text-primary-foreground hover:opacity-90">About More</Link>
            <a href="tel:+902125349344" className="flex items-center gap-2 font-display font-bold text-primary"><Phone className="size-5 text-accent" />+90 212 5349344</a>
          </div>
          <h3 className="mt-10 font-display text-lg font-bold text-primary">Our Company Values</h3>
          <div className="mt-4 grid grid-cols-3 gap-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-lg bg-secondary p-4 text-center">
                <img src={v.img} alt="" loading="lazy" className="mx-auto h-12 w-12 object-contain" />
                <p className="mt-2 font-semibold text-primary">{v.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary py-20">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-center font-display text-3xl font-bold text-primary md:text-4xl">Key Sectors</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {homeSectors.map((s) => (
              <Link key={s.slug} to="/sectors/$slug" params={{ slug: s.slug }} className="group overflow-hidden rounded-lg bg-background shadow-sm transition hover:shadow-lg">
                <img src={s.img} alt={s.title} loading="lazy" className="aspect-[4/3] w-full object-cover transition group-hover:scale-105" />
                <h3 className="p-5 font-display text-lg font-bold text-primary group-hover:text-accent">{s.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20">
        <h2 className="text-center font-display text-3xl font-bold text-primary md:text-4xl">Our Partners</h2>
        <div className="mt-10 grid grid-cols-3 items-center gap-8 md:grid-cols-6">
          {partners.map((p) => <img key={p.name} src={p.img} alt={p.name} loading="lazy" className="mx-auto h-20 w-auto object-contain" />)}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-20 md:grid-cols-2">
        <img src={talkImg} alt="Import export operations" loading="lazy" className="w-full rounded-lg" />
        <div>
          <h2 className="font-display text-4xl font-bold text-primary">Convinced?</h2>
          <p className="mt-3 text-lg text-muted-foreground">Well, let’s have a talk then.</p>
          <Link to="/contact" className="mt-6 inline-block rounded-md bg-accent px-7 py-3 font-display font-bold text-accent-foreground">Contact Us</Link>
        </div>
      </section>
    </>
  );
}
