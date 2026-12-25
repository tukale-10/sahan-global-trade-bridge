import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, Briefcase, Factory, Globe2, PackageCheck, ShieldCheck, Ship, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";
import { meta, PageHero } from "@/components/site/Layout";
import { ProcessSection, StartInquirySection } from "@/components/site/HomeSections";
import { KitchenGallerySection, ServiceSectorsStrip, TurnkeySolutionsSection } from "@/components/site/ServiceSections";
import { editorialPhotos, pageImgs, servicesContent } from "@/data/site";

const serviceDetails = [
  { icon: Globe2, summary: "Commercial export and import coordination managed end to end from Istanbul." },
  { icon: PackageCheck, summary: "Factory-direct supplier matching, price negotiation, and order consolidation." },
  { icon: Briefcase, summary: "Tender advisory, feasibility support, and turnkey project management." },
  { icon: Ship, summary: "Sea, air, and overland freight booking, export licensing, and customs clearance." },
  { icon: UtensilsCrossed, summary: "Full hotel, restaurant, and cafe furnishing, equipment, and kitchen delivery." },
  { icon: Factory, summary: "Sourcing, shipping, and on-site installation coordination for production lines." },
] as const;

export const Route = createFileRoute("/services")({
  head: () => meta(servicesContent.title, servicesContent.intro, pageImgs.services),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Deliver"
        title={servicesContent.title}
        subtitle="Single-source procurement, consulting, logistics, and turnkey project completion from Türkiye."
        image={editorialPhotos.heroPort}
      />

      <section className="border-b bg-secondary/50">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-center gap-3.5">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent"><PackageCheck className="size-5" /></span>
            <div>
              <p className="font-display text-xl font-extrabold text-primary">06 Core Services</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Single-Source Desk</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Ship className="size-5" /></span>
            <div>
              <p className="font-display text-xl font-extrabold text-primary">60,000 Tons / Yr</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Export Capacity</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><ShieldCheck className="size-5" /></span>
            <div>
              <p className="font-display text-xl font-extrabold text-primary">Factory-Direct</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Verified Turkish Mills</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Award className="size-5" /></span>
            <div>
              <p className="font-display text-xl font-extrabold text-primary">14+ Years</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Serving Global Buyers</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-start gap-12 px-4 py-20 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <img src={editorialPhotos.office} alt="Sahan Export Istanbul consultancy" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-lg" />
          <div className="grid grid-cols-2 gap-4">
            <img src={pageImgs.services} alt="Sahan Export services" className="aspect-square w-full rounded-xl border bg-card object-cover shadow-sm" />
            <img src={editorialPhotos.freight} alt="Logistics and steel supply" className="aspect-square w-full rounded-xl object-cover shadow-sm" />
          </div>
          <div className="rounded-2xl border bg-navy-deep p-6 text-primary-foreground shadow-md">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Single-Desk Accountability</p>
            <p className="mt-2 font-display text-xl font-extrabold">One Team From Factory Floor to Destination Port</p>
            <p className="mt-2 text-sm leading-relaxed text-primary-foreground/80">
              We handle supplier verification, pre-shipment quality checks, export documentation, and container logistics under a single contract.
            </p>
          </div>
        </div>

        <div className="space-y-8 lg:col-span-7">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Core Capabilities</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-primary md:text-4xl">End-to-End Trade &amp; Project Solutions</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{servicesContent.intro}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {servicesContent.items.map((item, i) => {
              const detail = serviceDetails[i] ?? serviceDetails[0];
              const Icon = detail.icon;
              return (
                <div key={item} className="group rounded-2xl border bg-card p-5 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-lg">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-accent group-hover:text-accent-foreground">
                      <Icon className="size-5" />
                    </span>
                    <span className="font-display text-xs font-extrabold tracking-widest text-muted-foreground/70">0{i + 1}</span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold leading-snug text-primary">{item}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{detail.summary}</p>
                </div>
              );
            })}
          </div>
          <div className="flex flex-wrap gap-4 pt-2">
            <Button asChild size="lg" className="bg-accent font-display font-bold text-accent-foreground hover:bg-accent/90">
              <Link to="/contact">Request a Quote <ArrowRight className="ml-1.5 size-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="font-display font-semibold">
              <Link to="/track-record">See Track Record</Link>
            </Button>
          </div>
        </div>
      </section>

      <TurnkeySolutionsSection />
      <KitchenGallerySection />
      <ProcessSection />
      <ServiceSectorsStrip />
      <StartInquirySection />
    </>
  );
}