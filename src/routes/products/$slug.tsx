import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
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
  return (
    <>
      <PageHero title={product.title} subtitle={product.subtitle} image={product.thumb} />
      <section className="mx-auto max-w-7xl space-y-14 px-4 py-20">
        <Button asChild variant="outline" size="sm">
          <Link to="/sectors/$slug" params={{ slug: "construction-materials" }}><ArrowLeft className="mr-1.5 size-4" /> All Construction Materials</Link>
        </Button>
        {product.variants.map((v, i) => (
          <div key={v.title ?? i} className="grid items-start gap-10 rounded-2xl border bg-card p-6 shadow-xs md:grid-cols-2 md:p-8">
            <div>
              {v.title && <h2 className="font-display text-2xl font-bold text-primary">{v.title}</h2>}
              <dl className="mt-4 divide-y overflow-hidden rounded-xl border">
                {v.specs.map((s, idx) => (
                  <div key={s.label} className={`grid grid-cols-[minmax(0,1fr)_auto] gap-4 px-4 py-3.5 text-sm sm:grid-cols-2 ${idx % 2 === 0 ? "bg-secondary/40" : "bg-card"}`}>
                    <dt className="font-display font-bold uppercase tracking-wide text-primary">{s.label}</dt>
                    <dd className="font-medium text-foreground">{s.value}</dd>
                  </div>
                ))}
              </dl>
              {v.note && <p className="mt-4 rounded-xl bg-accent/10 px-4 py-3 text-sm font-semibold text-accent-foreground">{v.note}</p>}
            </div>
            <Gallery images={v.gallery} alt={v.title ?? product.title} />
          </div>
        ))}
      </section>
    </>
  );
}
