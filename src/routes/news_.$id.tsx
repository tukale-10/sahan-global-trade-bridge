import {
  createFileRoute,
  Link,
  notFound,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { meta } from "@/components/site/Layout";
import { getPublicContent } from "@/lib/content.functions";
import { findPublishedArticle } from "@/lib/news";

export const Route = createFileRoute("/news_/$id")({
  loader: async ({ params }) => {
    const content = await getPublicContent();
    const article = findPublishedArticle(content.news_articles, params.id);
    if (!article) throw notFound();
    return article;
  },
  head: ({ loaderData }) => {
    if (!loaderData)
      return {
        ...meta("Article unavailable", "This news article is unavailable."),
        meta: [
          ...meta("Article unavailable", "This news article is unavailable.").meta,
          { name: "robots", content: "noindex" },
        ],
      };
    const p = loaderData.payload;
    const image =
      typeof p["image"] === "string" && p["image"].startsWith("https://") ? p["image"] : undefined;
    const tags = meta(p["title"], p["description"], image);
    return {
      meta: tags.meta.map((tag) =>
        tag.property === "og:type" ? { ...tag, content: "article" } : tag,
      ),
    };
  },
  component: ArticlePage,
  notFoundComponent: ArticleNotFound,
  errorComponent: ArticleError,
});

function ArticlePage() {
  const { payload: p } = Route.useLoaderData();
  return (
    <article className="mx-auto max-w-4xl px-4 py-10 md:py-16">
      <Link
        to="/news"
        className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to news
      </Link>
      <header className="mt-6 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
          Sahan Export · News
        </p>
        <h1 className="mt-4 break-words font-display text-3xl font-extrabold leading-tight tracking-tight text-primary sm:text-4xl md:text-5xl">
          {p["title"]}
        </h1>
        <div className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
          <CalendarDays className="size-4" aria-hidden="true" />
          <time>{p["date"]}</time>
        </div>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{p["description"]}</p>
      </header>
      {p["image"] && (
        <img
          src={p["image"]}
          alt={p["title"]}
          width={1200}
          height={675}
          fetchPriority="high"
          className="mt-8 aspect-video w-full rounded-2xl object-cover"
        />
      )}
      <div className="mx-auto mt-10 max-w-3xl space-y-6 break-words text-base leading-loose text-foreground">
        {String(p["body"] ?? "")
          .split(/\n\s*\n/)
          .filter(Boolean)
          .map((paragraph, index) => (
            <p key={index} className="whitespace-pre-line">
              {paragraph}
            </p>
          ))}
      </div>
      <div className="mt-12 border-t pt-6">
        <Link
          to="/news"
          className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          All news & updates
        </Link>
      </div>
    </article>
  );
}

function ArticleNotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="font-display text-3xl font-bold text-primary">Article not found</h1>
      <p className="mt-4 text-muted-foreground">
        This article is unavailable or is no longer published.
      </p>
      <Link
        to="/news"
        className="mt-6 inline-flex min-h-11 items-center font-semibold text-primary hover:underline"
      >
        Back to news
      </Link>
    </section>
  );
}

function ArticleError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <section className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="font-display text-3xl font-bold text-primary">This article couldn’t load</h1>
      <p className="mt-4 text-muted-foreground">Please try again or return to the news page.</p>
      <div className="mt-6 flex justify-center gap-6">
        <button
          className="min-h-11 font-semibold text-primary"
          onClick={() => {
            void router.invalidate();
            reset();
          }}
        >
          Try again
        </button>
        <Link
          to="/news"
          className="inline-flex min-h-11 items-center font-semibold text-primary hover:underline"
        >
          Back to news
        </Link>
      </div>
    </section>
  );
}
