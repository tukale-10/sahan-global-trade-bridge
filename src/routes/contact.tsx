import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Clock, Mail, MapPin, Phone, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { meta, PageHero } from "@/components/site/Layout";
import { TeamSection } from "@/components/site/TeamSection";
import { company, editorialPhotos, pageImgs } from "@/data/site";

const tel = (p: string) => `tel:${p.replace(/[^+\d]/g, "")}`;

export const Route = createFileRoute("/contact")({
  head: () => meta("Contact Us", "Contact Sahan Export LLC in Fatih, Istanbul: phone +90 (212) 5349344, info@sahanexport.com, and direct lines to our team.", pageImgs.contact),
  component: () => (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Contact Us"
        subtitle="Headquarters in Fatih, Istanbul — reach our export desk by phone, email, or direct mobile."
        image={editorialPhotos.consulting}
      />

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 lg:grid-cols-12">
        <div className="overflow-hidden rounded-3xl border bg-card shadow-sm lg:col-span-5">
          <img src={pageImgs.contact} alt="Sahan Export office in Istanbul" className="aspect-[16/9] w-full object-cover" />
          <div className="p-5 sm:p-7 md:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Headquarters</p>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold text-primary">{company.name}</h2>
            <ul className="mt-6 space-y-4 text-sm text-muted-foreground">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-accent" />
                <span className="leading-relaxed">{company.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-5 shrink-0 text-accent" />
                <span><strong className="text-foreground">Phone:</strong> <a href={tel(company.phone)} className="hover:text-accent">{company.phone}</a></span>
              </li>
              <li className="flex items-center gap-3">
                <Printer className="size-5 shrink-0 text-accent" />
                <span><strong className="text-foreground">Fax:</strong> {company.fax}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-5 shrink-0 text-accent" />
                <span className="min-w-0 break-words"><strong className="text-foreground">E-mail:</strong> <a href={`mailto:${company.email}`} className="hover:text-accent">{company.email}</a></span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="size-5 shrink-0 text-accent" />
                <span><strong className="text-foreground">Time Zone:</strong> Istanbul (TRT · UTC+3)</span>
              </li>
            </ul>
            <div className="mt-7 flex flex-wrap gap-3 border-t pt-6">
              <Button asChild className="bg-accent font-display font-bold text-accent-foreground hover:bg-accent/90">
                <a href={`mailto:${company.email}`}><Mail className="mr-1.5 size-4" /> Email Export Desk</a>
              </Button>
              <Button asChild variant="outline" className="font-display font-semibold">
                <a href={company.map} target="_blank" rel="noreferrer">Open in Maps <ArrowUpRight className="ml-1 size-4" /></a>
              </Button>
            </div>
          </div>
        </div>

        <div className="flex flex-col overflow-hidden rounded-3xl border bg-card shadow-sm lg:col-span-7">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b bg-secondary/45 px-4 py-4 sm:px-6">
            <div className="min-w-0">
              <p className="font-display text-sm font-extrabold text-primary">Fatih, Istanbul Location</p>
              <p className="text-xs text-muted-foreground">Başak İş Merkezi · Molla Gürani Mahallesi</p>
            </div>
            <a
              href={company.map}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-1 text-xs font-bold text-primary transition hover:text-accent"
            >
              Directions <ArrowUpRight className="size-3.5" />
            </a>
          </div>
          <iframe
            title="Sahan Export on the map"
            src="https://maps.google.com/maps?q=Sahan%20Export%20Ltd%2C%20Molla%20G%C3%BCrani%2C%20Sadi%20%C3%87e%C5%9Fmesi%20Sk.%20No%3A25%2C%2034093%20Fatih/%C4%B0stanbul&z=17&output=embed"
            className="min-h-[320px] w-full flex-1 sm:min-h-[420px]"
            loading="lazy"
          />
        </div>
      </section>

      <TeamSection />
    </>
  ),
});
