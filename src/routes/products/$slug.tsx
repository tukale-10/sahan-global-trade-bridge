import { createFileRoute, Link, notFound } from "@tanstack/react-router";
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
      <PageHero title={product.title} subtitle={product.subtitle} />
      <section className="mx-auto max-w-7xl space-y-16 px-4 py-16">
        <Link to="/sectors/$slug" params={{ slug: "construction-materials" }} className="text-sm font-semibold text-accent">← Construction Materials</Link>
        {product.variants.map((v, i) => (
          <div key={v.title ?? i} className="grid gap-10 md:grid-cols-2">
            <div>
              {v.title && <h2 className="font-display text-2xl font-bold text-primary">{v.title}</h2>}
              <dl className="mt-4 divide-y rounded-lg border">
                {v.specs.map((s) => (
                  <div key={s.label} className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 p-4 sm:grid-cols-2">
                    <dt className="font-display font-bold uppercase text-primary">{s.label}</dt>
                    <dd className="text-muted-foreground">{s.value}</dd>
                  </div>
                ))}
              </dl>
              {v.note && <p className="mt-4 font-semibold text-accent">{v.note}</p>}
            </div>
            <Gallery images={v.gallery} alt={v.title ?? product.title} />
          </div>
        ))}
      </section>
    </>
  );
}
