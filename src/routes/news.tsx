import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, CalendarDays, Newspaper } from "lucide-react";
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
      <PageHero
        title={newsContent.title}
        subtitle={newsContent.description}
        eyebrow="From Sahan Export"
      />
      <section className="mx-auto max-w-7xl px-4 py-12 md:py-16">
        {articles.length > 0 ? (
          <>
            <div className="mb-8 flex items-center gap-3">
              <span className="h-8 w-1 rounded-full bg-accent" />
              <h2 className="font-display text-2xl font-bold text-primary">Latest updates</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {articles.map(({ id, payload: p }, index) => (
                <article
                  key={id}
                  className="group min-w-0 overflow-hidden rounded-2xl border bg-card shadow-xs transition-shadow hover:shadow-md"
                >
                  <Link
                    to="/news/$id"
                    params={{ id }}
                    className="flex h-full flex-col rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                  >
                    <div className="h-44 overflow-hidden bg-secondary md:h-48">
                      {p["image"] ? (
                        <img
                          src={p["image"]}
                          alt=""
                          width={640}
                          height={360}
                          loading={index === 0 ? "eager" : "lazy"}
                          className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-primary/40">
                          <Newspaper className="size-12" aria-hidden="true" />
                        </div>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <CalendarDays className="size-3.5" aria-hidden="true" />
                        <time>{p["date"]}</time>
                      </div>
                      <h3 className="mt-3 break-words font-display text-xl font-bold leading-snug text-primary">
                        {p["title"]}
                      </h3>
                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                        {p["description"]}
                      </p>
                      <span className="mt-6 flex items-center justify-between border-t pt-4 text-sm font-semibold text-primary">
                        Read article
                        <ArrowUpRight className="size-4 text-primary" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </>
        ) : (
          <div className="rounded-3xl border bg-secondary/40 px-6 py-16 text-center">
            <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Newspaper className="size-8" aria-hidden="true" />
            </div>
            <h2 className="mt-6 font-display text-2xl font-bold text-primary">
              {newsContent.emptyTitle}
            </h2>
            <p className="mt-3 text-muted-foreground">{newsContent.emptyDescription}</p>
          </div>
        )}
      </section>
    </>
  );
}
