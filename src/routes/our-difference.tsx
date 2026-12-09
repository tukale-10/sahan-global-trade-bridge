import { createFileRoute } from "@tanstack/react-router";
import { meta, PageHero } from "@/components/site/Layout";
import { editorialPhotos, pageImgs } from "@/data/site";

const items = [
  ["Professional", "International trade is all about timing. SAHAN guarantees the most efficient and professional business process with our 13 years of experience in export/import, procurement and supply."],
  ["Flexibility", "Using our strong connections with suppliers and freight forwarders, we are able to provide you with more options and opportunities to increase the utility of your business."],
  ["Understanding", "Our goal with every customer is to establish a stable & long-term business relationship. We will provide you our support before, during and well after your order/sale, because we understand our customer’s needs."],
  ["Directly", "We work directly as part of the factory to ensure our customers the highest profit margin. This also means that working with us means working with the factory itself."],
] as const;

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
          {items.map(([t, d], i) => (
            <div key={t} className="rounded-2xl border bg-card p-6 shadow-xs transition hover:border-accent/60 hover:shadow-md">
              <span className="inline-flex size-9 items-center justify-center rounded-lg bg-accent/15 font-display text-xs font-extrabold text-accent">0{i + 1}</span>
              <h2 className="mt-4 font-display text-xl font-extrabold text-primary">{t}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  ),
});
