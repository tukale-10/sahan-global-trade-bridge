import { useSiteContent } from "@/components/site/ContentProvider";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, Building2, CheckCircle2, Globe2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { meta, PageHero } from "@/components/site/Layout";
import { TeamSection } from "@/components/site/TeamSection";
import { editorialPhotos, pageImgs, values } from "@/data/site";

const specializations = [
  "Foodstuffs & Consumer Products",
  "Construction Materials & Steel",
  "Electrical Materials & Power",
  "Tanks & Heavy Trailers",
  "HORECA Equipment (Hotels, Restaurants & Cafes)",
  "Home, Office & School Furniture",
  "Agricultural Equipments & Irrigation",
  "Industrial Factory Machineries & Turnkey Projects",
];

export const Route = createFileRoute("/about")({
  head: () => meta("About Us", "Sahan Export LLC, founded 2012 in Istanbul: export, import, procurement and supply with 14 years of experience.", pageImgs.about),
  component: AboutPage,
});

function AboutPage() {
  const headline = useSiteContent().site_headlines.find(r => r.id === "about")?.payload;
  return (
    <>
      <PageHero
        eyebrow="Corporate Profile"
        title={headline?.["title"] || "About Us"}
        subtitle={headline?.["description"] || "Who we are? Istanbul-based global procurement, export, and supply chain solutions since 2012."}
        image={editorialPhotos.heroPort}
      />

      <section className="border-b bg-secondary/50">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-center gap-3.5">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Building2 className="size-5" /></span>
            <div>
              <p className="font-display text-2xl font-extrabold text-primary">23/08/2012</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Founded in Istanbul</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><ShieldCheck className="size-5" /></span>
            <div>
              <p className="font-display text-2xl font-extrabold text-primary">No. 831553</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Commercial Registry</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Award className="size-5" /></span>
            <div>
              <p className="font-display text-2xl font-extrabold text-primary">7390498550</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Turkish Tax Number</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent"><Globe2 className="size-5" /></span>
            <div>
              <p className="font-display text-2xl font-extrabold text-accent">14+ Years</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Global Export Experience</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-start gap-12 px-4 py-20 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <img src={pageImgs.about} alt="Sahan Export" className="w-full rounded-2xl border bg-card shadow-lg" />
          <img src={editorialPhotos.consulting} alt="Istanbul trade office" loading="lazy" className="aspect-[16/10] w-full rounded-2xl object-cover shadow-md" />
          <div className="rounded-2xl border bg-navy-deep p-6 text-primary-foreground shadow-md">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Istanbul Headquarters</p>
            <p className="mt-2 font-display text-2xl font-extrabold">14 Years of Experience!</p>
            <p className="mt-2 text-sm leading-relaxed text-primary-foreground/80">
              Single-source procurement, consulting, and export logistics connecting Turkish manufacturers to worldwide buyers.
            </p>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-7">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Who We Are</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-primary md:text-4xl">
              Your Trusted Turkish Export &amp; Procurement Partner
            </h2>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>SAHAN Export LLC was founded in <strong className="text-foreground">23/08/2012</strong>, registered under the Turkish commercial registry No. <strong className="text-foreground">831553</strong>, and tax No. <strong className="text-foreground">7390498550</strong>, which is based at Molla Gürani Mahallesi Sadiçeşmesi Sok. Başak İş Merk. No:25 Kat:2 D:21 Fatih Istanbul TURKIYE.</p>
            <p>SAHAN is an Export/import, procurement and supply company with professional sourcing, consulting and logistic capabilities, delivering a complete single source procurement and export solutions to its customers worldwide.</p>
            <p>SAHAN undertakes the procurement of any project, but since 2012 it has specialized in some key sectors and has more than 14 years of experience: Foodstuffs, Construction materials, Electrical materials, Tanks &amp; Trailers, Hotel, Restaurant and Cafe “<strong className="text-foreground">HORECA</strong>” equipment, Furniture “Home, Office &amp; School”, Agricultural equipments, all types of Machines “factories” and all kinds of Project completion solutions.</p>
            <p>SAHAN is a Global Procurement &amp; Supply Chain Solutions provider focused on bringing high quality, exclusive products and services from TURKEY to its customers world wide.</p>
          </div>

          <div className="rounded-2xl border bg-secondary/45 p-6">
            <h3 className="font-display text-base font-extrabold text-primary">Key Sectors &amp; Capabilities</h3>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {specializations.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-foreground">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Button asChild size="lg" className="bg-accent font-display font-bold text-accent-foreground hover:bg-accent/90">
              <Link to="/contact">Work With Us <ArrowRight className="ml-1.5 size-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="font-display font-semibold">
              <Link to="/brands-certificates">View Certificates</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-t bg-background py-16">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Our Foundation</p>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-primary md:text-3xl">Values That Guide Every Shipment</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="flex items-start gap-4 rounded-2xl border bg-card p-6 shadow-xs">
                <img src={v.img} alt={v.title} loading="lazy" className="size-14 shrink-0 rounded-xl bg-secondary/60 object-contain p-2" />
                <div>
                  <h3 className="font-display text-lg font-extrabold text-primary">{v.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{v.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TeamSection
        eyebrow="Leadership & Export Desk"
        title="Meet Our Team"
        subtitle="Our Istanbul-based directors and export specialists handle sourcing, documentation, and direct client coordination."
      />
    </>
  );
}
