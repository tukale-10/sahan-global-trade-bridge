import { createFileRoute } from "@tanstack/react-router";
import { LightboxGallery } from "@/components/site/LightboxGallery";
import { meta, PageHero } from "@/components/site/Layout";
import { certificates, editorialPhotos } from "@/data/site";

export const Route = createFileRoute("/brands-certificates")({
  head: () => meta("Our Brands & Certificates", "Sahan Export's tax registration, İMMİB membership, activity certificate and trademark registration."),
  component: () => (
    <>
      <PageHero title="Our Brands & Certificates" subtitle="Official Turkish trade registrations, İMMİB membership, and trademark certificates." image={editorialPhotos.consulting} />
      <section className="mx-auto max-w-7xl px-4 py-20">
        <LightboxGallery images={certificates} alt="Sahan Export certificate" columns={4} />
      </section>
    </>
  ),
});
