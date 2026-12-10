import { createFileRoute } from "@tanstack/react-router";
import { Newspaper } from "lucide-react";
import { meta, PageHero } from "@/components/site/Layout";
import { newsContent } from "@/data/site";

export const Route = createFileRoute("/news")({
  head: () => meta(newsContent.title, newsContent.description),
  component: NewsPage,
});

function NewsPage() {
  return (
    <>
      <PageHero title={newsContent.title} subtitle={newsContent.description} />
      <section className="mx-auto max-w-7xl px-4 py-16 md:py-24">
        <div className="rounded-3xl border bg-secondary/40 px-6 py-16 text-center">
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Newspaper className="size-8" aria-hidden="true" />
          </div>
          <h2 className="mt-6 font-display text-2xl font-bold text-primary">{newsContent.emptyTitle}</h2>
          <p className="mt-3 text-muted-foreground">{newsContent.emptyDescription}</p>
        </div>
      </section>
    </>
  );
}