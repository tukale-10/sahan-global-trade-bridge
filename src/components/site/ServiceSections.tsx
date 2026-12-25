import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, CheckCircle2, Factory, Landmark, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSiteContent } from "./ContentProvider";
import { Gallery } from "./Layout";
import { editorialPhotos, homeSectors, kitchenGallery } from "@/data/site";

const turnkeyTracks = [
  {
    icon: UtensilsCrossed,
    eyebrow: "Hospitality & Residential",
    title: "HORECA & Turnkey Furnishing",
    photo: editorialPhotos.commercialKitchen,
    description:
      "End-to-end furnishing and equipment procurement for hotels, hospitals, restaurants, cafes, offices, and residential towers.",
    bullets: [
      "Commercial kitchen & catering lines",
      "Custom room, lobby & office furniture",
      "Consolidated multi-factory container loading",
    ],
  },
  {
    icon: Factory,
    eyebrow: "Industrial Lines",
    title: "Factory Machinery & Installation",
    photo: editorialPhotos.furnitureFactory,
    description:
      "From early-stage feasibility and line selection to shipping and on-site installation coordination for small and medium factories.",
    bullets: [
      "Water bottling & food processing plants",
      "Furniture & manufacturing machinery",
      "Technical commissioning & spare parts",
    ],
  },
  {
    icon: Landmark,
    eyebrow: "Public & Energy Sector",
    title: "Government Tenders & Infrastructure",
    photo: editorialPhotos.waterPumping,
    description:
      "Compliant bid preparation, factory inspection, and bulk supply for ministries, utilities, airports, and municipal projects.",
    bullets: [
      "Water supply pipes, pumps & generators",
      "Aviation fueling & telecom tower packages",
      "Full export licensing & inspection dossiers",
    ],
  },
] as const;

export function TurnkeySolutionsSection() {
  return (
    <section className="bg-navy-deep py-16 md:py-24 text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Specialized Programs</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
              Turnkey Solutions Beyond Standard Supply
            </h2>
            <p className="mt-3 text-base leading-relaxed text-primary-foreground/75">
              Dedicated project teams coordinate multi-vendor sourcing, factory inspections, and on-site delivery for complex commercial and public contracts.
            </p>
          </div>
          <Button asChild variant="secondary" className="shrink-0 font-display font-bold">
            <Link to="/track-record">View Completed Projects <ArrowRight className="ml-1.5 size-4" /></Link>
          </Button>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {turnkeyTracks.map((track) => {
            const Icon = track.icon;
            return (
              <div
                key={track.title}
                className="group flex flex-col overflow-hidden rounded-2xl border border-primary-foreground/12 bg-primary-foreground/5 transition hover:border-accent/60 hover:bg-primary-foreground/8"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={track.photo}
                    alt={track.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/20 to-transparent" />
                  <span className="absolute left-4 top-4 inline-flex size-10 items-center justify-center rounded-xl bg-accent text-accent-foreground shadow-md">
                    <Icon className="size-5" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">{track.eyebrow}</p>
                  <h3 className="mt-1.5 font-display text-xl font-extrabold">{track.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-primary-foreground/80">{track.description}</p>
                  <ul className="mt-5 space-y-2 border-t border-primary-foreground/12 pt-4 text-sm text-primary-foreground/90">
                    {track.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function KitchenGallerySection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">HORECA Projects</p>
        <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-primary md:text-4xl">
          Commercial Kitchen Equipment
        </h2>
        <p className="mt-2 text-base text-muted-foreground">
          Cooking lines, ovens, extraction hoods, stainless steel worktops, and cookware for hotels, restaurants, and cafes.
        </p>
      </div>
      <Gallery images={kitchenGallery} alt="Commercial kitchen equipment" />
    </section>
  );
}

export function ServiceSectorsStrip() {
  const homeSectors = useSiteContent().sectors.map(r => r.payload) as typeof import("@/data/site").homeSectors;
  return (
    <section className="border-t bg-secondary/50 py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Industries Served</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-primary md:text-4xl">
              Six Core Export Sectors
            </h2>
            <p className="mt-2 text-base text-muted-foreground">
              Every service above is backed by established Turkish factory networks across our six main product lines.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {homeSectors.map((s) => (
            <Link
              key={s.slug}
              to="/sectors/$slug"
              params={{ slug: s.slug }}
              className="group flex items-center gap-4 rounded-2xl border bg-card p-4 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-md"
            >
              <img
                src={s.img}
                alt={s.title}
                loading="lazy"
                className="size-16 shrink-0 rounded-xl object-cover"
              />
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-base font-extrabold text-primary group-hover:text-accent">{s.title}</h3>
                <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{s.summary}</p>
              </div>
              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition group-hover:text-accent" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}