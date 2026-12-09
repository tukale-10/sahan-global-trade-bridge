import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { meta, PageHero } from "@/components/site/Layout";
import { editorialPhotos, finishedProjects } from "@/data/site";

export const Route = createFileRoute("/finished-projects")({
  head: () =>
    meta(
      "Finished Projects",
      "Completed procurement, supply, and installation projects delivered by Sahan Export across Somalia and Ethiopia.",
    ),
  component: FinishedProjectsPage,
});

function FinishedProjectsPage() {
  return (
    <>
      <PageHero
        title="Finished Projects"
        subtitle="Case Studies & Completed Supply Contracts Across East Africa"
        image={editorialPhotos.projects}
      />
      <section className="mx-auto grid max-w-7xl items-start gap-12 px-4 py-20 lg:grid-cols-12">
        <div className="space-y-5 lg:sticky lg:top-28 lg:col-span-4">
          <img src={editorialPhotos.projects} alt="Completed infrastructure and industrial projects" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-lg" />
          <div className="rounded-2xl border bg-secondary/70 p-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Track Record</p>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-primary">Delivered on Schedule</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
              From government water infrastructure and airport jet-fueling operations to factory installations and commercial towers.
            </p>
            <Button asChild className="mt-5 w-full bg-accent font-display font-bold text-accent-foreground hover:bg-accent/90">
              <Link to="/contact">Discuss Your Project <ArrowRight className="ml-1.5 size-4" /></Link>
            </Button>
          </div>
        </div>

        <div className="lg:col-span-8">
          <Accordion type="multiple" defaultValue={finishedProjects.map((p) => p.title)} className="space-y-4">
            {finishedProjects.map((project, idx) => (
              <AccordionItem key={project.title} value={project.title} className="overflow-hidden rounded-2xl border bg-card shadow-xs">
                <AccordionTrigger className="px-6 py-4 text-left font-display text-base font-bold text-primary hover:no-underline md:text-lg">
                  <span className="flex items-center gap-3.5">
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 font-display text-xs font-extrabold text-primary">
                      0{idx + 1}
                    </span>
                    <span>{project.title}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="border-t bg-secondary/30 px-6 pb-5 pt-4 text-sm leading-relaxed text-foreground">
                  <div className="space-y-2.5">
                    {project.details.map((paragraph) => (
                      <p key={paragraph} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
                        <span>{paragraph}</span>
                      </p>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}