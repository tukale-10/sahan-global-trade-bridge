import { createFileRoute } from "@tanstack/react-router";
import { meta, PageHero } from "@/components/site/Layout";
import { certificates } from "@/data/site";

export const Route = createFileRoute("/brands-certificates")({
  head: () => meta("Our Brands & Certificates", "Sahan Export's tax registration, İMMİB membership, activity certificate and trademark registration."),
  component: () => (
    <>
      <PageHero title="Our Brands & Certificates" />
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-16 sm:grid-cols-2 lg:grid-cols-4">
        {certificates.map((src, i) => (
          <a key={src} href={src} target="_blank" rel="noreferrer" className="rounded-lg border bg-background p-3 shadow-sm hover:shadow-lg">
            <img src={src} alt={`Certificate ${i + 1}`} loading={i < 4 ? "eager" : "lazy"} className="w-full" />
          </a>
        ))}
      </section>
    </>
  ),
});
