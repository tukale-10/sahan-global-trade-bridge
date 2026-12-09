import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { meta, PageHero } from "@/components/site/Layout";
import { finishedProjects } from "@/data/site";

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
      <PageHero title="Finished Projects" subtitle="Case Studies" />
      <section className="mx-auto max-w-4xl space-y-4 px-4 py-16">
        {finishedProjects.map((project) => (
          <details
            key={project.title}
            open
            className="group overflow-hidden rounded-md border border-primary/30 bg-background shadow-sm"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 bg-primary px-5 py-3.5 font-display text-base font-bold text-primary-foreground [&::-webkit-details-marker]:hidden">
              <span>{project.title}</span>
              <ChevronDown className="size-4 shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <div className="space-y-3 px-5 py-4 text-sm leading-relaxed text-foreground">
              {project.details.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </details>
        ))}
      </section>
    </>
  );
}