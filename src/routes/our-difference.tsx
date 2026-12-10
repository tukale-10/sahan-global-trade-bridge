import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Briefcase, Factory, Handshake, Layers, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { meta, PageHero } from "@/components/site/Layout";
import { ProcessSection } from "@/components/site/HomeSections";
import { differencePillars, editorialPhotos, pageImgs } from "@/data/site";

const pillarIcons = [Briefcase, Layers, Handshake, Factory] as const;

export const Route = createFileRoute("/our-difference")({
  head: () => meta("Our Difference", "Professionalism, flexibility, understanding and working directly with factories: what makes Sahan Export different.", pageImgs.difference),
  component: () => (
    <>
      <PageHero
        eyebrow="Why Sahan Export"
        title="Our Difference"
        subtitle="Professionalism, flexibility, market understanding, and direct Turkish factory access on every order."
        image={editorialPhotos.logistics}
      />
      <section className="mx-auto grid max-w-7xl items-start gap-12 px-4 py-20 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <img src={pageImgs.difference} alt="Our difference" className="w-full rounded-2xl border bg-card shadow-lg" />
          <img src={editorialPhotos.logistics} alt="Factory-direct supply logistics" loading="lazy" className="aspect-[16/10] w-full rounded-2xl object-cover shadow-md" />
          <div className="rounded-2xl border bg-secondary/60 p-6">
            <div className="flex items-center gap-3">
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-accent/15 text-accent"><ShieldCheck className="size-5" /></span>
              <div>
                <p className="font-display text-sm font-extrabold text-primary">Registered &amp; Verified Exporter</p>
                <p className="text-xs text-muted-foreground">Registry No. 831553 · Tax No. 7390498550 · İMMİB Member</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button asChild size="sm" className="bg-accent font-display font-bold text-accent-foreground hover:bg-accent/90">
                <Link to="/contact">Start an Inquiry <ArrowRight className="ml-1 size-3.5" /></Link>
              </Button>
              <Button asChild size="sm" variant="outline" className="font-display font-semibold">
                <Link to="/brands-certificates">View Certificates</Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-7">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Four Core Advantages</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-primary md:text-4xl">
              Built to Protect Your Timeline &amp; Margin
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Instead of adding middlemen, Sahan operates as your dedicated procurement desk inside Türkiye — aligning factory capacity, inspection, and shipping under one roof.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {differencePillars.map((item, i) => {
              const Icon = pillarIcons[i] ?? Briefcase;
              return (
                <div key={item.title} className="group rounded-2xl border bg-card p-6 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-lg">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-accent group-hover:text-accent-foreground">
                      <Icon className="size-5" />
                    </span>
                    <span className="font-display text-xs font-extrabold tracking-widest text-muted-foreground/70">0{i + 1}</span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-extrabold text-primary">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ProcessSection />
    </>
  ),
});
