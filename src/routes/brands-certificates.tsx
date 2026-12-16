import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, FileCheck2, Landmark, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LightboxGallery } from "@/components/site/LightboxGallery";
import { meta, PageHero } from "@/components/site/Layout";
import { certificates, editorialPhotos } from "@/data/site";

const certificateLabels = [
  "Turkish Tax Registration (Vergi Levhası)",
  "İMMİB Exporters’ Association Membership",
  "Istanbul Chamber Activity Certificate",
  "Registered Trademark Certificate",
];

export const Route = createFileRoute("/brands-certificates")({
  head: () => meta("Our Brands & Certificates", "Sahan Export's tax registration, İMMİB membership, activity certificate and trademark registration."),
  component: () => (
    <>
      <PageHero
        eyebrow="Verified Credentials"
        title="Our Brands & Certificates"
        subtitle="Official Turkish trade registrations, İMMİB membership, chamber activity records, and trademark certificates."
        image={editorialPhotos.consulting}
      />

      <section className="border-b bg-secondary/50">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-center gap-3.5">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Landmark className="size-5" /></span>
            <div>
              <p className="font-display text-lg font-extrabold text-primary">Registry No. 831553</p>
              <p className="text-xs text-muted-foreground">Turkish Commercial Registry</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><FileCheck2 className="size-5" /></span>
            <div>
              <p className="font-display text-lg font-extrabold text-primary">Tax No. 7390498550</p>
              <p className="text-xs text-muted-foreground">Istanbul Tax Office</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><ShieldCheck className="size-5" /></span>
            <div>
              <p className="font-display text-lg font-extrabold text-primary">İMMİB Member</p>
              <p className="text-xs text-muted-foreground">Istanbul Mineral &amp; Metals</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent"><Award className="size-5" /></span>
            <div>
              <p className="font-display text-lg font-extrabold text-accent">Registered Brand</p>
              <p className="text-xs text-muted-foreground">Turkish Patent &amp; Trademark</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Official Documentation</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-primary">Inspect Our Registrations</h2>
            <p className="mt-2 text-base text-muted-foreground">
              {certificates.length > 0
                ? "Click any certificate below to view the full-resolution document for tender pre-qualification and buyer due diligence."
                : "Copies of our tax, İMMİB membership, activity and trademark certificates are available on request for tender pre-qualification and buyer due diligence."}
            </p>
          </div>
          <Button asChild variant="outline" className="shrink-0 font-display font-semibold">
            <Link to="/contact">Request Tender Dossier <ArrowRight className="ml-1.5 size-4" /></Link>
          </Button>
        </div>
        <LightboxGallery images={certificates} alt="Sahan Export certificate" captions={certificateLabels} columns={4} />
      </section>
    </>
  ),
});
