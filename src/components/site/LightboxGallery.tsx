import { useState } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function LightboxGallery({
  images,
  alt,
  columns = 3,
  captions,
}: {
  images: string[];
  alt: string;
  columns?: 2 | 3 | 4;
  captions?: string[] | undefined;
}) {
  const [active, setActive] = useState<number | null>(null);
  if (!images.length) return null;

  const gridCls =
    columns === 4
      ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
      : columns === 2
        ? "grid-cols-2"
        : "grid-cols-2 md:grid-cols-3";

  const prev = () => setActive((i) => (i === null ? null : (i - 1 + images.length) % images.length));
  const next = () => setActive((i) => (i === null ? null : (i + 1) % images.length));

  return (
    <>
      <div className={`grid gap-3 sm:gap-4 ${captions ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" : gridCls}`}>
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(i)}
            className="group relative flex flex-col overflow-hidden rounded-2xl border bg-card text-left shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="relative overflow-hidden bg-muted">
              <img
                src={src}
                alt={captions?.[i] ?? `${alt} ${i + 1}`}
                loading="lazy"
                className={captions
                  ? "aspect-[3/4] w-full object-contain bg-background p-3 transition duration-500 group-hover:scale-105"
                  : "aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"}
              />
              <span className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-navy-deep/50 via-transparent to-transparent p-3 transition group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:hover)]:opacity-0">
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm">
                  <Expand className="size-4" />
                </span>
              </span>
            </div>
            {captions?.[i] && (
              <div className="border-t px-4 py-3">
                <p className="font-display text-sm font-bold text-primary group-hover:text-accent">{captions[i]}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">Click to inspect full document</p>
              </div>
            )}
          </button>
        ))}
      </div>

      <Dialog open={active !== null} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent className="max-h-[calc(100dvh-2rem)] w-[calc(100vw-1rem)] max-w-4xl overflow-y-auto border-border/50 bg-navy-deep p-3 pt-12 text-primary-foreground sm:p-4 sm:pt-12">
          <DialogTitle className="sr-only">
            {active !== null ? (captions?.[active] ?? `${alt} ${active + 1}`) : alt}
          </DialogTitle>
          {active !== null && (
            <div className="relative flex flex-col items-center">
              <img
                src={images[active]}
                alt={captions?.[active] ?? `${alt} ${active + 1}`}
                className="max-h-[60dvh] w-full rounded-lg object-contain"
              />
              {captions?.[active] && (
                <p className="mt-3 font-display text-sm font-bold text-primary-foreground">{captions[active]}</p>
              )}
              {images.length > 1 && (
                <div className="mt-3 flex w-full items-center justify-between px-1">
                  <Button variant="secondary" size="sm" className="min-h-11" onClick={prev}>
                    <ChevronLeft className="mr-1 size-4" /> Previous
                  </Button>
                  <span className="text-xs font-medium text-primary-foreground/75">
                    {active + 1} / {images.length}
                  </span>
                  <Button variant="secondary" size="sm" className="min-h-11" onClick={next}>
                    Next <ChevronRight className="ml-1 size-4" />
                  </Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}