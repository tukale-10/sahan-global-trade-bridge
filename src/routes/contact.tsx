import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Printer } from "lucide-react";
import { meta, PageHero } from "@/components/site/Layout";
import { company, editorialPhotos, pageImgs, staff } from "@/data/site";

const tel = (p: string) => `tel:${p.replace(/[^+\d]/g, "")}`;
const initials = (name: string) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

export const Route = createFileRoute("/contact")({
  head: () => meta("Contact Us", "Contact Sahan Export LLC in Fatih, Istanbul: phone +90 (212) 5349344, info@sahanexport.com, and direct lines to our team.", pageImgs.contact),
  component: () => (
    <>
      <PageHero title="Contact Us" subtitle="HQ Office · Fatih, Istanbul, Türkiye" image={editorialPhotos.consulting} />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 md:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
          <img src={pageImgs.contact} alt="Sahan Export office in Istanbul" className="aspect-[16/9] w-full object-cover" />
          <div className="p-7">
            <h2 className="font-display text-2xl font-extrabold text-primary">{company.name}</h2>
            <ul className="mt-5 space-y-3.5 text-sm text-muted-foreground">
              <li className="flex gap-3"><MapPin className="mt-0.5 size-5 shrink-0 text-accent" />{company.address}</li>
              <li className="flex gap-3"><Phone className="size-5 shrink-0 text-accent" /><span><strong className="text-foreground">Phone:</strong> <a href={tel(company.phone)} className="hover:text-accent">{company.phone}</a></span></li>
              <li className="flex gap-3"><Printer className="size-5 shrink-0 text-accent" /><span><strong className="text-foreground">Fax:</strong> {company.fax}</span></li>
              <li className="flex gap-3"><Mail className="size-5 shrink-0 text-accent" /><span><strong className="text-foreground">E-mail:</strong> <a href={`mailto:${company.email}`} className="hover:text-accent">{company.email}</a></span></li>
            </ul>
          </div>
        </div>
        <iframe
          title="Sahan Export on the map"
          src="https://maps.google.com/maps?q=Ba%C5%9Fak%20%C4%B0%C5%9F%20Merkezi%20Sadi%C3%A7e%C5%9Fmesi%20Sok%20Fatih%20%C4%B0stanbul&z=16&output=embed"
          className="h-[450px] w-full rounded-2xl border shadow-sm md:h-full"
          loading="lazy"
        />
      </section>
      <section className="bg-secondary/70 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Direct Contacts</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-primary">Our Team</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {staff.map((p) => (
              <div key={p.email} className="rounded-2xl border bg-card p-6 shadow-xs transition hover:border-accent/60 hover:shadow-md">
                <div className="flex items-center gap-3.5">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary font-display text-sm font-bold text-primary-foreground">
                    {initials(p.name)}
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-primary">{p.name}</h3>
                    <p className="text-xs text-muted-foreground">{p.role || "Export & Operations"}</p>
                  </div>
                </div>
                <div className="mt-5 space-y-2 border-t pt-4">
                  <a href={`mailto:${p.email}`} className="flex items-center gap-2 text-sm font-medium text-foreground transition hover:text-accent"><Mail className="size-4 text-accent" />{p.email}</a>
                  {p.phones.map((ph) => <a key={ph} href={tel(ph)} className="flex items-center gap-2 text-sm text-muted-foreground transition hover:text-accent"><Phone className="size-4 text-accent" />GSM: {ph}</a>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  ),
});
