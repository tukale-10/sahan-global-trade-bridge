import { createFileRoute } from "@tanstack/react-router";
import { meta, PageHero } from "@/components/site/Layout";
import { pageImgs } from "@/data/site";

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
      <PageHero title="Our Difference" subtitle="Professionalism | Flexibility | Understanding | Directly" />
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:grid-cols-2">
        <img src={pageImgs.difference} alt="Our difference" className="w-full rounded-lg" />
        <div className="grid gap-5">
          {items.map(([t, d]) => (
            <div key={t} className="rounded-lg border-l-4 border-accent bg-secondary p-5">
              <h2 className="font-display text-xl font-bold text-primary">{t}</h2>
              <p className="mt-2 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  ),
});
