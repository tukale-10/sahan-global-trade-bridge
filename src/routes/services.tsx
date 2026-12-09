import { createFileRoute } from "@tanstack/react-router";
import { meta, PageHero } from "@/components/site/Layout";
import { pageImgs, servicesContent } from "@/data/site";

export const Route = createFileRoute("/services")({
  head: () => meta(servicesContent.title, servicesContent.intro, pageImgs.services),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero title={servicesContent.title} />
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 md:grid-cols-2">
        <img src={pageImgs.services} alt="Sahan Export services" className="mx-auto w-full max-w-md rounded-lg object-contain" />
        <div className="space-y-6 text-muted-foreground">
          <p className="leading-relaxed text-foreground">{servicesContent.intro}</p>
          <ul className="list-disc space-y-2.5 pl-5 text-foreground">
            {servicesContent.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}