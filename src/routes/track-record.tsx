import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Briefcase, Globe2, Layers, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { meta, PageHero } from "@/components/site/Layout";
import { editorialPhotos, trackRecord } from "@/data/site";
import { useSiteContent } from "@/components/site/ContentProvider";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/track-record")({
  head: () =>
    meta(
      "Track Record",
      "Completed procurement, supply, and installation projects delivered by Sahan Export across Somalia and Ethiopia.",
    ),
  component: TrackRecordPage,
});

function TrackRecordPage() {
  const trackRecord = useSiteContent().projects.map(r => r.payload) as (typeof import("@/data/site").trackRecord[number] & {image?:string})[];
  return (
    <>
      <PageHero
        eyebrow="Proven Delivery"
        title="Track Record"
        subtitle="Completed Supply Contracts & Delivered Projects Across East Africa"
        image={editorialPhotos.projects}
      />

      <section className="border-b bg-secondary/50">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:grid-cols-3">
          <div className="flex items-center gap-3.5">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent"><Briefcase className="size-5" /></span>
            <div>
              <p className="font-display text-2xl font-extrabold text-primary">{String(trackRecord.length).padStart(2, "0")} Completed</p>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Major Projects Delivered</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Globe2 className="size-5" /></span>
            <div>
              <p className="font-display text-2xl font-extrabold text-primary">Somalia &amp; Ethiopia</p>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Markets Served</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Layers className="size-5" /></span>
            <div>
              <p className="font-display text-2xl font-extrabold text-primary">Water · Energy · Industry</p>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Sectors Covered</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 md:py-28">
        <div className="space-y-16 md:space-y-24">
          {trackRecord.map((project, idx) => {
            const flipped = idx % 2 === 1;
            return (
              <article key={project.title} className="grid items-center gap-8 md:grid-cols-2 lg:gap-16">
                <div className={cn("group relative", flipped && "md:order-2")}>
                  <div className="overflow-hidden rounded-3xl shadow-xl ring-1 ring-border/60">
                    <img
                      src={project.image || editorialPhotos[project.photo]}
                      alt={`${project.title} — ${project.category}`}
                      loading="lazy"
                      className="aspect-[16/11] w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <span className="absolute left-5 top-5 rounded-full bg-navy-deep/85 px-3.5 py-1.5 font-display text-xs font-bold uppercase tracking-wider text-primary-foreground backdrop-blur-sm">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className={cn(flipped && "md:order-1")}>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-accent">
                      {project.category}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                      <MapPin className="size-3.5 text-accent" />
                      {project.location}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-tight text-primary md:text-3xl">
                    {project.title}
                  </h2>

                  <div className="mt-5 space-y-3 border-l-2 border-accent/45 pl-5">
                    {project.details.map((paragraph) => (
                      <p key={paragraph} className="text-sm leading-relaxed text-muted-foreground md:text-base">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-5 rounded-3xl border bg-secondary/60 p-8 md:flex-row md:items-center md:p-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Next Project</p>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-primary md:text-3xl">Tell us what you need sourced</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              From single consignments to full factory installations, our teams coordinate sourcing, shipping and installation end to end.
            </p>
          </div>
          <Button asChild size="lg" className="shrink-0 bg-accent font-display font-bold text-accent-foreground hover:bg-accent/90">
            <Link to="/contact">Start a Project <ArrowRight className="ml-1.5 size-4" /></Link>
          </Button>
        </div>
      </section>
    </>
  );
}
