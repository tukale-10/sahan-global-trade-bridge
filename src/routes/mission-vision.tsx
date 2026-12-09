import { createFileRoute } from "@tanstack/react-router";
import { Compass, Target } from "lucide-react";
import { meta, PageHero } from "@/components/site/Layout";
import { editorialPhotos, pageImgs } from "@/data/site";

export const Route = createFileRoute("/mission-vision")({
  head: () => meta("Mission & Vision", "Sahan Export's vision: to be the first recommended procurement, export, project consultant and supply company from Türkiye.", pageImgs.mission),
  component: () => (
    <>
      <PageHero title="Mission & Vision" subtitle="Foreign trade And Consultancy Company" image={editorialPhotos.projects} />
      <section className="mx-auto grid max-w-7xl items-start gap-12 px-4 py-20 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <img src={pageImgs.mission} alt="Mission and vision" className="w-full rounded-2xl border bg-card shadow-lg" />
          <img src={editorialPhotos.heroPort} alt="International shipping port" loading="lazy" className="aspect-[16/10] w-full rounded-2xl object-cover shadow-md" />
        </div>
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-2xl border bg-card p-8 shadow-sm">
            <div className="inline-flex size-11 items-center justify-center rounded-xl bg-accent/15 text-accent"><Compass className="size-6" /></div>
            <h2 className="mt-4 font-display text-2xl font-extrabold text-primary">Vision</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">To be the first recommended Procurement, Export, Project Consultant and Supply Company from TURKIYE.</p>
          </div>
          <div className="rounded-2xl border bg-card p-8 shadow-sm">
            <div className="inline-flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><Target className="size-6" /></div>
            <h2 className="mt-4 font-display text-2xl font-extrabold text-primary">Mission</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">To provide international customers with high quality Turkish products, and assist them to comprehend and follow the market bargains, logistics and custom procedures to make our customers get the best deals and products/services.</p>
            <p className="mt-3 leading-relaxed text-muted-foreground">To provide a superior quality, cost effective end to end Export, Procurement and Project Consultancy services, through strong customer focus, continuous improvement, reliability and trust – consistently exceeding our customers’ expectations through WIN to WIN policy.</p>
          </div>
        </div>
      </section>
    </>
  ),
});
