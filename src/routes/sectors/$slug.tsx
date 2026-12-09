import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Gallery, meta, PageHero } from "@/components/site/Layout";
import { editorialPhotos, homeSectors, products, sectors } from "@/data/site";

export const Route = createFileRoute("/sectors/$slug")({
  loader: ({ params }) => {
    const sector = sectors.find((s) => s.slug === params.slug);
    if (!sector) throw notFound();
    return { sector };
  },
  head: ({ loaderData }) =>
    loaderData
      ? meta(loaderData.sector.title, loaderData.sector.intro[0] ?? `${loaderData.sector.title} exported by Sahan Export from Türkiye.`, loaderData.sector.gallery[0] ?? loaderData.sector.cards?.[0]?.img)
      : { meta: [{ title: "Sector not found | Sahan Export" }, { name: "robots", content: "noindex" }] },
  notFoundComponent: () => <div className="mx-auto max-w-7xl px-4 py-24 text-center"><h1 className="font-display text-3xl font-bold text-primary">Sector not found</h1><Link to="/" className="mt-4 inline-block text-accent">Back home</Link></div>,
  errorComponent: () => <div className="px-4 py-24 text-center">This page didn't load.</div>,
  component: SectorPage,
});

function SectorPage() {
  const { sector } = Route.useLoaderData();
  const isSteel = sector.slug === "construction-materials";
  const heroImg = homeSectors.find((s) => s.slug === sector.slug)?.img ?? editorialPhotos.logistics;
  return (
    <>
      <PageHero title={sector.title} subtitle={sector.tagline} image={heroImg} />
      <section className="mx-auto max-w-7xl space-y-14 px-4 py-20">
        {(sector.intro.length > 0 || sector.blocks.length > 0) && (
          <div className="grid gap-10 md:grid-cols-2">
            <div className="space-y-4 text-base leading-relaxed text-muted-foreground">{sector.intro.map((p) => <p key={p}>{p}</p>)}</div>
            <div className="space-y-5">
              {sector.blocks.map((b) => (
                <div key={b.heading} className="rounded-2xl border bg-secondary/70 p-6">
                  {b.heading && <h2 className="font-display text-lg font-bold text-primary">{b.heading}</h2>}
                  {b.text && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.text}</p>}
                  {b.items && <ul className="mt-2.5 list-inside list-disc space-y-1.5 text-sm text-muted-foreground">{b.items.map((i) => <li key={i}>{i}</li>)}</ul>}
                </div>
              ))}
              {sector.note && <p className="font-semibold text-accent">{sector.note}</p>}
            </div>
          </div>
        )}
        {isSteel && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <Link key={p.slug} to="/products/$slug" params={{ slug: p.slug }} className="group overflow-hidden rounded-2xl border bg-card shadow-xs transition duration-200 hover:-translate-y-1 hover:border-accent/60 hover:shadow-xl">
                <div className="overflow-hidden">
                  <img src={p.thumb} alt={p.title} loading="lazy" className="aspect-[436/280] w-full object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <div className="flex items-start justify-between gap-3 p-5">
                  <div>
                    <h3 className="font-display text-lg font-bold text-primary group-hover:text-accent">{p.title}</h3>
                    <p className="mt-0.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">{p.subtitle}</p>
                  </div>
                  <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted-foreground transition group-hover:text-accent" />
                </div>
              </Link>
            ))}
          </div>
        )}
        {sector.cards && sector.cards.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sector.cards.map((c) => (
              <div key={c.title} className="group overflow-hidden rounded-2xl border bg-card shadow-xs transition hover:shadow-lg">
                <div className="overflow-hidden">
                  <img src={c.img} alt={c.title} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <h3 className="p-5 font-display text-lg font-bold text-primary">{c.title}</h3>
              </div>
            ))}
          </div>
        )}
        <Gallery images={sector.gallery} alt={sector.title} />
      </section>
    </>
  );
}
