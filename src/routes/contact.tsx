import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Printer } from "lucide-react";
import { meta, PageHero } from "@/components/site/Layout";
import { company, pageImgs, staff } from "@/data/site";

const tel = (p: string) => `tel:${p.replace(/[^+\d]/g, "")}`;

export const Route = createFileRoute("/contact")({
  head: () => meta("Contact Us", "Contact Sahan Export LLC in Fatih, Istanbul: phone +90 (212) 5349344, info@sahanexport.com, and direct lines to our team.", pageImgs.contact),
  component: () => (
    <>
      <PageHero title="Contact Us" subtitle="HQ Office / Istanbul Türkiye" />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-2">
        <div>
          <img src={pageImgs.contact} alt="Sahan Export office in Istanbul" className="w-full rounded-lg" />
          <h2 className="mt-8 font-display text-2xl font-bold text-primary">{company.name}</h2>
          <ul className="mt-4 space-y-3 text-muted-foreground">
            <li className="flex gap-3"><MapPin className="size-5 shrink-0 text-accent" />{company.address}</li>
            <li className="flex gap-3"><Phone className="size-5 shrink-0 text-accent" /><span><strong className="text-foreground">Phone:</strong> <a href={tel(company.phone)}>{company.phone}</a></span></li>
            <li className="flex gap-3"><Printer className="size-5 shrink-0 text-accent" /><span><strong className="text-foreground">Fax:</strong> {company.fax}</span></li>
            <li className="flex gap-3"><Mail className="size-5 shrink-0 text-accent" /><span><strong className="text-foreground">E-mail:</strong> <a href={`mailto:${company.email}`}>{company.email}</a></span></li>
          </ul>
        </div>
        <iframe
          title="Sahan Export on the map"
          src="https://maps.google.com/maps?q=Ba%C5%9Fak%20%C4%B0%C5%9F%20Merkezi%20Sadi%C3%A7e%C5%9Fmesi%20Sok%20Fatih%20%C4%B0stanbul&z=16&output=embed"
          className="h-[450px] w-full rounded-lg border md:h-full"
          loading="lazy"
        />
      </section>
      <section className="bg-secondary py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="font-display text-3xl font-bold text-primary">Our Team</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {staff.map((p) => (
              <div key={p.email} className="rounded-lg bg-background p-6 shadow-sm">
                <h3 className="font-display text-lg font-bold text-primary">{p.name}</h3>
                <p className="text-sm text-muted-foreground">{p.role || "—"}</p>
                <a href={`mailto:${p.email}`} className="mt-3 flex items-center gap-2 text-sm hover:text-accent"><Mail className="size-4 text-accent" />{p.email}</a>
                {p.phones.map((ph) => <a key={ph} href={tel(ph)} className="mt-1 flex items-center gap-2 text-sm hover:text-accent"><Phone className="size-4 text-accent" />GSM: {ph}</a>)}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  ),
});
