import { useState } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function LightboxGallery({ images, alt, columns = 3 }: { images: string[]; alt: string; columns?: 2 | 3 | 4 }) {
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
      <div className={`grid gap-4 ${gridCls}`}>
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(i)}
            className="group relative overflow-hidden rounded-xl border bg-muted text-left shadow-xs transition hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <img
              src={src}
              alt={`${alt} ${i + 1}`}
              loading={i < 4 ? "eager" : "lazy"}
              className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <span className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-navy-deep/50 via-transparent to-transparent p-3 opacity-0 transition group-hover:opacity-100">
              <span className="inline-flex size-8 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm">
                <Expand className="size-4" />
              </span>
            </span>
          </button>
        ))}
      </div>

      <Dialog open={active !== null} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent className="max-w-4xl border-border/50 bg-navy-deep p-3 text-primary-foreground sm:p-4">
          <DialogTitle className="sr-only">
            {alt} {active !== null ? active + 1 : ""}
          </DialogTitle>
          {active !== null && (
            <div className="relative flex flex-col items-center">
              <img
                src={images[active]}
                alt={`${alt} ${active + 1}`}
                className="max-h-[78vh] w-full rounded-lg object-contain"
              />
              {images.length > 1 && (
                <div className="mt-3 flex w-full items-center justify-between px-1">
                  <Button variant="secondary" size="sm" onClick={prev}>
                    <ChevronLeft className="mr-1 size-4" /> Previous
                  </Button>
                  <span className="text-xs font-medium text-primary-foreground/75">
                    {active + 1} / {images.length}
                  </span>
                  <Button variant="secondary" size="sm" onClick={next}>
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