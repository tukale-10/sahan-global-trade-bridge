import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Gallery, meta, PageHero } from "@/components/site/Layout";
import { products } from "@/data/site";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = products.find((p) => p.slug === params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) =>
    loaderData
      ? meta(loaderData.product.title, `${loaderData.product.title} specifications: sizes, thickness and lengths available from Sahan Export.`, loaderData.product.thumb)
      : { meta: [{ title: "Product not found | Sahan Export" }, { name: "robots", content: "noindex" }] },
  notFoundComponent: () => <div className="mx-auto max-w-7xl px-4 py-24 text-center"><h1 className="font-display text-3xl font-bold text-primary">Product not found</h1><Link to="/sectors/$slug" params={{ slug: "construction-materials" }} className="mt-4 inline-block text-accent">All steel products</Link></div>,
  errorComponent: () => <div className="px-4 py-24 text-center">This page didn't load.</div>,
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const related = products.filter((p) => p.slug !== product.slug);

  return (
    <>
      <PageHero
        eyebrow="Steel Specifications"
        title={product.title}
        subtitle={product.subtitle}
        image={product.thumb}
        parent={{ label: "Construction Materials", to: "/sectors/construction-materials" }}
      />

      <section className="mx-auto max-w-7xl space-y-12 px-4 py-16 md:py-20">
        <div className="grid gap-3 border-b pb-6 sm:flex sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
          <Button asChild variant="outline" size="sm" className="h-auto min-h-11 whitespace-normal py-3 font-display font-semibold">
            <Link to="/sectors/$slug" params={{ slug: "construction-materials" }}>
              <ArrowLeft className="mr-1.5 size-4" /> All Construction Materials
            </Link>
          </Button>
          <Button asChild size="sm" className="h-auto min-h-11 whitespace-normal bg-accent py-3 text-center font-display font-bold text-accent-foreground hover:bg-accent/90">
            <Link to="/contact">
              Request Quote for {product.title} <ArrowRight className="ml-1.5 size-4" />
            </Link>
          </Button>
        </div>

        <div className="space-y-10">
          {product.variants.map((v, i) => (
            <div key={v.title ?? i} className="grid min-w-0 items-start gap-8 rounded-3xl border bg-card p-4 shadow-xs sm:p-6 md:p-8 lg:grid-cols-12">
              <div className={v.gallery.length > 0 ? "min-w-0 lg:col-span-6" : "min-w-0 lg:col-span-12"}>
                <div className="flex items-center gap-3">
                  {product.variants.length > 1 && (
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent/15 font-display text-xs font-extrabold text-accent">
                      0{i + 1}
                    </span>
                  )}
                  <h2 className="font-display text-2xl font-extrabold text-primary">{v.title ?? "Technical Specifications"}</h2>
                </div>

                <dl className="mt-5 divide-y overflow-hidden rounded-2xl border">
                  {v.specs.map((s, idx) => (
                    <div
                      key={s.label}
                      className={`grid gap-1.5 px-4 py-3.5 text-sm sm:grid-cols-2 sm:gap-4 sm:px-5 ${idx % 2 === 0 ? "bg-secondary/45" : "bg-card"}`}
                    >
                      <dt className="font-display text-xs font-extrabold uppercase tracking-wider text-primary">{s.label}</dt>
                      <dd className="min-w-0 break-words font-semibold text-foreground">{s.value}</dd>
                    </div>
                  ))}
                </dl>

                {v.note && (
                  <p className="mt-4 flex items-center gap-2 rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 text-sm font-semibold text-primary">
                    <CheckCircle2 className="size-4 shrink-0 text-accent" />
                    <span>{v.note}</span>
                  </p>
                )}
              </div>

              {v.gallery.length > 0 && (
                <div className="min-w-0 lg:col-span-6">
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">Product Photos · Click to Zoom</p>
                  <Gallery images={v.gallery} alt={v.title ?? product.title} />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="border-t bg-secondary/50 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Construction Materials</p>
          <h2 className="mt-1.5 font-display text-2xl font-extrabold text-primary">More Steel Products</h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <Link
                key={p.slug}
                to="/products/$slug"
                params={{ slug: p.slug }}
                className="group grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border bg-card p-4 shadow-xs transition hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-md"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <img src={p.thumb} alt={p.title} loading="lazy" className="size-12 shrink-0 rounded-lg object-cover" />
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-bold text-primary group-hover:text-accent">{p.title}</h3>
                    <p className="truncate text-xs text-muted-foreground">{p.subtitle}</p>
                  </div>
                </div>
                <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition group-hover:text-accent" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
