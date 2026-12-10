import { createFileRoute } from "@tanstack/react-router";
import { meta, PageHero } from "@/components/site/Layout";
import { differencePillars, editorialPhotos, pageImgs } from "@/data/site";

export const Route = createFileRoute("/our-difference")({
  head: () => meta("Our Difference", "Professionalism, flexibility, understanding and working directly with factories: what makes Sahan Export different.", pageImgs.difference),
  component: () => (
    <>
      <PageHero title="Our Difference" subtitle="Professionalism · Flexibility · Understanding · Directly" image={editorialPhotos.logistics} />
      <section className="mx-auto grid max-w-7xl items-start gap-12 px-4 py-20 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <img src={pageImgs.difference} alt="Our difference" className="w-full rounded-2xl border bg-card shadow-lg" />
          <img src={editorialPhotos.logistics} alt="Factory-direct supply logistics" loading="lazy" className="aspect-[16/10] w-full rounded-2xl object-cover shadow-md" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {differencePillars.map((item, i) => (
            <div key={item.title} className="rounded-2xl border bg-card p-6 shadow-xs transition hover:border-accent/60 hover:shadow-md">
              <span className="inline-flex size-9 items-center justify-center rounded-lg bg-accent/15 font-display text-xs font-extrabold text-accent">0{i + 1}</span>
              <h2 className="mt-4 font-display text-xl font-extrabold text-primary">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  ),
});
