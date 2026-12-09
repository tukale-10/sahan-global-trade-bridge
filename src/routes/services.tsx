import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { meta, PageHero } from "@/components/site/Layout";
import { editorialPhotos, pageImgs, servicesContent } from "@/data/site";

export const Route = createFileRoute("/services")({
  head: () => meta(servicesContent.title, servicesContent.intro, pageImgs.services),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        title={servicesContent.title}
        subtitle="Single-source procurement, consulting, logistics, and turnkey project completion from Türkiye."
        image={editorialPhotos.consulting}
      />
      <section className="mx-auto grid max-w-7xl items-start gap-12 px-4 py-20 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <img src={editorialPhotos.consulting} alt="Sahan Export Istanbul consultancy" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-lg" />
          <div className="grid grid-cols-2 gap-4">
            <img src={pageImgs.services} alt="Sahan Export services" className="aspect-square w-full rounded-xl border bg-card object-cover shadow-sm" />
            <img src={editorialPhotos.logistics} alt="Logistics and steel supply" className="aspect-square w-full rounded-xl object-cover shadow-sm" />
          </div>
        </div>
        <div className="space-y-8 lg:col-span-7">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">What We Deliver</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-primary">End-to-End Trade &amp; Project Solutions</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{servicesContent.intro}</p>
          </div>
          <div className="grid gap-3.5 sm:grid-cols-2">
            {servicesContent.items.map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-xl border bg-card p-4 shadow-xs transition hover:border-accent/60 hover:shadow-md">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" />
                <span className="text-sm font-semibold leading-snug text-foreground">{item}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-4 pt-2">
            <Button asChild size="lg" className="bg-accent font-display font-bold text-accent-foreground hover:bg-accent/90">
              <Link to="/contact">Request a Quote <ArrowRight className="ml-1.5 size-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="font-display font-semibold">
              <Link to="/finished-projects">See Finished Projects</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}