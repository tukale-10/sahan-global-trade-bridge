import { createFileRoute } from "@tanstack/react-router";
import { meta, PageHero } from "@/components/site/Layout";
import { pageImgs } from "@/data/site";

export const Route = createFileRoute("/mission-vision")({
  head: () => meta("Mission & Vision", "Sahan Export's vision: to be the first recommended procurement, export, project consultant and supply company from Türkiye.", pageImgs.mission),
  component: () => (
    <>
      <PageHero title="Mission & Vision" subtitle="Foreign trade And Consultancy Company" />
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:grid-cols-2">
        <img src={pageImgs.mission} alt="Mission and vision" className="w-full rounded-lg" />
        <div className="space-y-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-primary">Vision</h2>
            <p className="mt-3 text-muted-foreground">To be the first recommended Procurement, Export, Project Consultant and Supply Company from TURKIYE.</p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-primary">Mission</h2>
            <p className="mt-3 text-muted-foreground">To provide international customers with high quality Turkish products, and assist them to comprehend and follow the market bargains, logistics and custom procedures to make our customers get the best deals and products/services.</p>
            <p className="mt-3 text-muted-foreground">To provide a superior quality, cost effective end to end Export, Procurement and Project Consultancy services, through strong customer focus, continuous improvement, reliability and trust – consistently exceeding our customers’ expectations through WIN to WIN policy.</p>
          </div>
        </div>
      </section>
    </>
  ),
});
