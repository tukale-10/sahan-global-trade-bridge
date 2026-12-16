import { createFileRoute } from "@tanstack/react-router";
import { Newspaper } from "lucide-react";
import { meta, PageHero } from "@/components/site/Layout";
import { useSiteContent } from "@/components/site/ContentProvider";
import { newsContent } from "@/data/site";

export const Route = createFileRoute("/news")({
  head: () => meta(newsContent.title, newsContent.description),
  component: NewsPage,
});

function NewsPage() {
  const articles = useSiteContent().news_articles;
  return (
    <>
      <PageHero title={newsContent.title} subtitle={newsContent.description} />
      <section className="mx-auto max-w-7xl px-4 py-16 md:py-24">
        {articles.length > 0 ? <div className="grid gap-8 md:grid-cols-2">{articles.map(({id,payload:p}) => <article key={id} className="overflow-hidden rounded-3xl border bg-card">{p["image"] && <img src={p["image"]} alt={p["title"]} loading="lazy" className="aspect-video w-full object-cover"/>}<div className="p-7"><time className="text-xs text-muted-foreground">{p["date"]}</time><h2 className="mt-3 font-display text-2xl font-bold text-primary">{p["title"]}</h2><p className="mt-3 font-medium">{p["description"]}</p><div className="mt-5 whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">{p["body"]}</div></div></article>)}</div> : <div className="rounded-3xl border bg-secondary/40 px-6 py-16 text-center">
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Newspaper className="size-8" aria-hidden="true" />
          </div>
          <h2 className="mt-6 font-display text-2xl font-bold text-primary">{newsContent.emptyTitle}</h2>
          <p className="mt-3 text-muted-foreground">{newsContent.emptyDescription}</p>
        </div>}
      </section>
    </>
  );
}