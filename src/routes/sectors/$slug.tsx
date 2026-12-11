import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Gallery, meta, PageHero } from "@/components/site/Layout";
import { useSiteContent } from "@/components/site/ContentProvider";
import { getPublicContent } from "@/lib/content.functions";
import { editorialPhotos, homeSectors, products, sectors } from "@/data/site";

export const Route = createFileRoute("/sectors/$slug")({
  loader: async ({ params }) => {
    const content = await getPublicContent();
    const sector = content.sectors.find((s) => s.id === params.slug)?.payload as (typeof sectors[number] & {img?:string}) | undefined;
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
  const heroImg = sector.img || homeSectors.find((s) => s.slug === sector.slug)?.img || editorialPhotos.logistics;
  const otherSectors = useSiteContent().sectors.map(r => r.payload).filter(s => s["slug"] !== sector.slug) as typeof homeSectors;

  return (
    <>
      <PageHero
        eyebrow="Export Sector"
        title={sector.title}
        subtitle={sector.tagline ?? "Factory-direct Turkish procurement, export documentation, and international shipping."}
        image={heroImg}
      />

      <section className="mx-auto max-w-7xl space-y-16 px-4 py-20">
        {(sector.intro.length > 0 || (sector.blocks ?? []).length > 0) && (
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className={(sector.blocks ?? []).length > 0 ? "space-y-5 lg:col-span-5" : "max-w-3xl space-y-5 lg:col-span-12"}>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Sector Overview</p>
              <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
                {sector.intro.map((p) => <p key={p}>{p}</p>)}
              </div>
              <div className="pt-2">
                <Button asChild className="bg-accent font-display font-bold text-accent-foreground hover:bg-accent/90">
                  <Link to="/contact">Request Sector Quote <ArrowRight className="ml-1.5 size-4" /></Link>
                </Button>
              </div>
            </div>

            {(sector.blocks ?? []).length > 0 && (
              <div className="space-y-5 lg:col-span-7">
                {(sector.blocks ?? []).map((b, idx) => (
                  <div key={b.heading ?? idx} className="rounded-2xl border bg-card p-6 shadow-xs">
                    {b.heading && <h2 className="font-display text-lg font-extrabold text-primary">{b.heading}</h2>}
                    {b.text && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.text}</p>}
                    {b.items && (
                      <ul className="mt-3.5 grid gap-2 sm:grid-cols-2">
                        {b.items.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm text-foreground">
                            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
                {sector.note && (
                  <p className="rounded-xl border border-accent/40 bg-accent/10 px-5 py-3.5 text-sm font-semibold text-primary">
                    {sector.note}
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {isSteel && (
          <div>
            <div className="mb-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Steel Catalog</p>
                <h2 className="mt-1.5 font-display text-2xl font-extrabold text-primary md:text-3xl">
                  {products.length} Structural &amp; Construction Steel Lines
                </h2>
              </div>
              <p className="text-sm text-muted-foreground">Select any product for full thickness, size &amp; length specifications.</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((p) => (
                <Link
                  key={p.slug}
                  to="/products/$slug"
                  params={{ slug: p.slug }}
                  className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-xs transition duration-200 hover:-translate-y-1 hover:border-accent/60 hover:shadow-xl"
                >
                  <div className="overflow-hidden bg-muted">
                    <img src={p.thumb} alt={p.title} loading="lazy" className="aspect-[436/280] w-full object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-1 items-start justify-between gap-3 p-5">
                    <div>
                      <h3 className="font-display text-lg font-extrabold text-primary transition group-hover:text-accent">{p.title}</h3>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{p.subtitle}</p>
                      <p className="mt-3 text-xs font-bold text-accent">View Specifications →</p>
                    </div>
                    <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted-foreground transition group-hover:text-accent" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {sector.cards && sector.cards.length > 0 && (
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Product Lines</p>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold text-primary md:text-3xl">Available Categories</h2>
            <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {sector.cards.map((c) => (
                <div key={c.title} className="group overflow-hidden rounded-2xl border bg-card shadow-xs transition hover:border-accent/50 hover:shadow-lg">
                  <div className="overflow-hidden bg-muted">
                    <img src={c.img} alt={c.title} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <h3 className="p-5 font-display text-lg font-extrabold text-primary">{c.title}</h3>
                </div>
              ))}
            </div>
          </div>
        )}

        {sector.gallery.length > 0 && (
          <div>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Visual Reference</p>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-primary">Product Gallery</h2>
              </div>
              <p className="text-xs text-muted-foreground">Click any photo to open full-screen view</p>
            </div>
            <Gallery images={sector.gallery} alt={sector.title} />
          </div>
        )}
      </section>

      <section className="border-t bg-secondary/50 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Continue Exploring</p>
          <h2 className="mt-1.5 font-display text-2xl font-extrabold text-primary">Other Export Sectors</h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {otherSectors.map((s) => (
              <Link
                key={s.slug}
                to="/sectors/$slug"
                params={{ slug: s.slug }}
                className="group flex flex-col justify-between rounded-2xl border bg-card p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-md"
              >
                <div>
                  <h3 className="font-display text-sm font-extrabold text-primary group-hover:text-accent">{s.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{s.summary}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-primary group-hover:text-accent">
                  Explore <ArrowRight className="size-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
