import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Compass, Handshake, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { meta, PageHero } from "@/components/site/Layout";
import { editorialPhotos, pageImgs, values } from "@/data/site";

export const Route = createFileRoute("/mission-vision")({
  head: () => meta("Mission & Vision", "Sahan Export's vision: to be the first recommended procurement, export, project consultant and supply company from Türkiye.", pageImgs.mission),
  component: () => (
    <>
      <PageHero
        eyebrow="Corporate Direction"
        title="Mission & Vision"
        subtitle="Foreign Trade and Consultancy Company — built on reliability, transparency, and a win-to-win policy."
        image={editorialPhotos.projects}
      />
      <section className="mx-auto grid max-w-7xl items-start gap-12 px-4 py-20 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <img src={pageImgs.mission} alt="Mission and vision" className="w-full rounded-2xl border bg-card shadow-lg" />
          <img src={editorialPhotos.heroPort} alt="International shipping port" loading="lazy" className="aspect-[16/10] w-full rounded-2xl object-cover shadow-md" />
        </div>
        <div className="space-y-6 lg:col-span-7">
          <div className="relative overflow-hidden rounded-2xl border bg-card p-8 shadow-sm">
            <div className="flex items-center gap-3.5">
              <div className="inline-flex size-12 items-center justify-center rounded-xl bg-accent/15 text-accent"><Compass className="size-6" /></div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Where We Aim</p>
                <h2 className="font-display text-2xl font-extrabold text-primary">Vision</h2>
              </div>
            </div>
            <p className="mt-5 border-l-2 border-accent pl-5 text-base font-medium leading-relaxed text-foreground md:text-lg">
              To be the first recommended Procurement, Export, Project Consultant and Supply Company from TURKIYE.
            </p>
          </div>

          <div className="rounded-2xl border bg-card p-8 shadow-sm">
            <div className="flex items-center gap-3.5">
              <div className="inline-flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary"><Target className="size-6" /></div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">How We Deliver</p>
                <h2 className="font-display text-2xl font-extrabold text-primary">Mission</h2>
              </div>
            </div>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>To provide international customers with high quality Turkish products, and assist them to comprehend and follow the market bargains, logistics and custom procedures to make our customers get the best deals and products/services.</p>
              <p>To provide a superior quality, cost effective end to end Export, Procurement and Project Consultancy services, through strong customer focus, continuous improvement, reliability and trust – consistently exceeding our customers’ expectations through WIN to WIN policy.</p>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border bg-navy-deep p-7 text-primary-foreground sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/20 text-accent"><Handshake className="size-5" /></span>
              <div>
                <h3 className="font-display text-lg font-extrabold">WIN to WIN Trade Policy</h3>
                <p className="mt-1 text-sm text-primary-foreground/80">Long-term partnerships built on honest pricing, verified quality, and dependable delivery.</p>
              </div>
            </div>
            <Button asChild className="shrink-0 bg-accent font-display font-bold text-accent-foreground hover:bg-accent/90">
              <Link to="/our-difference">Our Difference <ArrowRight className="ml-1.5 size-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-t bg-secondary/50 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Core Principles</p>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-primary md:text-3xl">What Our Customers Count On</h2>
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
    </>
  ),
});
