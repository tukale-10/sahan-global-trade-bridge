import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Briefcase,
  Factory,
  Globe2,
  Mail,
  MapPin,
  PackageCheck,
  Phone,
  ShieldCheck,
  Ship,
  UtensilsCrossed,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { company, differencePillars, processSteps, servicesContent, talkImg } from "@/data/site";

const serviceMeta = [
  { icon: Globe2, summary: "End-to-end commercial export and import coordination from Istanbul." },
  { icon: PackageCheck, summary: "Single-source supplier matching, negotiation, and bulk consolidation." },
  { icon: Briefcase, summary: "Tender advisory, feasibility support, and turnkey project management." },
  { icon: Ship, summary: "Container booking, export licensing, certificates, and customs clearance." },
  { icon: UtensilsCrossed, summary: "Complete hotel, restaurant, and cafe furnishing and kitchen supply." },
  { icon: Factory, summary: "Sourcing, shipping, and installation coordination for industrial lines." },
] as const;

export function CoreServicesSection() {
  return (
    <section className="border-t bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">What We Do</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-primary md:text-4xl">
              End-to-End Export &amp; Procurement Services
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              From sourcing directly from Turkish manufacturers to customs clearance and site delivery, one desk manages your entire supply chain.
            </p>
          </div>
          <Button asChild variant="outline" className="shrink-0 font-display font-semibold">
            <Link to="/services">View All Services <ArrowRight className="ml-1.5 size-4" /></Link>
          </Button>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {servicesContent.items.map((title, i) => {
            const meta = serviceMeta[i] ?? serviceMeta[0];
            const Icon = meta.icon;
            return (
              <div
                key={title}
                className="group flex flex-col rounded-2xl border bg-card p-6 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary/8 text-primary transition group-hover:bg-accent group-hover:text-accent-foreground">
                    <Icon className="size-5" />
                  </span>
                  <span className="font-display text-xs font-extrabold tracking-widest text-muted-foreground/70">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold leading-snug text-primary">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{meta.summary}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="border-t bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">How We Work</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-primary md:text-4xl">
            Four Clear Steps From Inquiry to Delivery
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            A transparent procurement workflow designed for international buyers, ministries, and private contractors.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((s) => (
            <div key={s.step} className="relative rounded-2xl border bg-secondary/45 p-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-10 items-center justify-center rounded-xl bg-primary font-display text-sm font-extrabold text-primary-foreground">
                  {s.step}
                </span>
                <div className="h-px flex-1 bg-border" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-primary">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhySahanSection() {
  return (
    <section className="bg-secondary/60 py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Our Difference</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-primary md:text-4xl">
            Why Global Buyers Partner With Sahan Export
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Registered in Istanbul since 2012, we combine direct factory access with verified Turkish trade credentials so your orders arrive on spec and on schedule.
          </p>
          <div className="mt-7 rounded-2xl border bg-card p-6 shadow-xs">
            <div className="flex items-center gap-3">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <ShieldCheck className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-primary">Verified Turkish Exporter</p>
                <p className="text-xs text-muted-foreground">Registry No. 831553 · Tax No. 7390498550 · İMMİB Member</p>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button asChild size="sm" variant="outline" className="font-display font-semibold">
                <Link to="/brands-certificates">
                  <Award className="mr-1.5 size-4 text-accent" /> View Certificates
                </Link>
              </Button>
              <Button asChild size="sm" variant="ghost" className="font-display font-semibold text-primary">
                <Link to="/our-difference">Read More <ArrowRight className="ml-1 size-3.5" /></Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {differencePillars.map((item, i) => (
            <div key={item.title} className="rounded-2xl border bg-card p-6 shadow-xs transition hover:border-accent/60 hover:shadow-md">
              <span className="inline-flex size-9 items-center justify-center rounded-lg bg-accent/15 font-display text-xs font-extrabold text-accent">
                0{i + 1}
              </span>
              <h3 className="mt-4 font-display text-xl font-extrabold text-primary">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StartInquirySection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:py-24">
      <div className="grid items-center gap-10 overflow-hidden rounded-3xl border bg-card p-6 shadow-sm md:p-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <img
            src={talkImg}
            alt="International container shipping vessel"
            loading="lazy"
            className="aspect-[16/11] w-full rounded-2xl object-cover shadow-md"
          />
        </div>
        <div className="lg:col-span-7">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Start Your Order</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-primary md:text-4xl">
            Convinced? Let’s talk about your next shipment.
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
            Reach our Istanbul export desk directly for product specifications, tender inquiries, or turnkey supply quotes.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <a
              href="tel:+902125349344"
              className="flex items-center gap-3 rounded-xl border bg-secondary/50 px-4 py-3 text-sm transition hover:border-accent"
            >
              <Phone className="size-4 shrink-0 text-accent" />
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Direct Phone</p>
                <p className="font-display font-bold text-primary">{company.phone}</p>
              </div>
            </a>
            <a
              href={`mailto:${company.email}`}
              className="flex items-center gap-3 rounded-xl border bg-secondary/50 px-4 py-3 text-sm transition hover:border-accent"
            >
              <Mail className="size-4 shrink-0 text-accent" />
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Email Desk</p>
                <p className="break-all font-display font-bold text-primary">{company.email}</p>
              </div>
            </a>
          </div>
          <p className="mt-4 flex items-start gap-2 text-xs text-muted-foreground">
            <MapPin className="mt-0.5 size-3.5 shrink-0 text-accent" />
            {company.address}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-accent px-7 font-display font-bold text-accent-foreground shadow-sm hover:bg-accent/90">
              <Link to="/contact">Contact Our Team <ArrowRight className="ml-1.5 size-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="font-display font-semibold">
              <Link to="/services">Explore Services</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}