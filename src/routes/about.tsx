import { createFileRoute } from "@tanstack/react-router";
import { meta, PageHero } from "@/components/site/Layout";
import { pageImgs } from "@/data/site";

export const Route = createFileRoute("/about")({
  head: () => meta("About Us", "Sahan Export LLC, founded 2012 in Istanbul: export, import, procurement and supply with 14 years of experience.", pageImgs.about),
  component: () => (
    <>
      <PageHero title="About us" subtitle="Who we are?" />
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:grid-cols-2">
        <img src={pageImgs.about} alt="Sahan Export" className="w-full rounded-lg" />
        <div className="space-y-4 text-muted-foreground">
          <p>SAHAN Export LLC was founded in <strong className="text-foreground">23/08/2012</strong>, registered under the Turkish commercial registry No. 831553, and tax No. <strong className="text-foreground">7390498550</strong>, which is based at Molla Gürani Mahallesi Sadiçeşmesi Sok. Başak İş Merk. No:25 Kat:2 D:21 Fatih Istanbul TURKIYE.</p>
          <p>SAHAN is an Export/import, procurement and supply company with professional sourcing, consulting and logistic capabilities, delivering a complete single source procurement and export solutions to its customers worldwide.</p>
          <p>SAHAN undertakes the procurement of any project, but since 2012 it has specialized in some key sectors and has more than 14 years of experience: Foodstuffs, Construction materials, Electrical materials, Tanks &amp; Trailers, Hotel, Restaurant and Cafe “<strong className="text-foreground">HORECA</strong>” equipment, Furniture “Home, Office &amp; School”, Agricultural equipments, all types of Machines “factories” and all kinds of Project completion solutions.</p>
          <p>SAHAN is a Global Procurement &amp; Supply Chain Solutions provider focused on bringing high quality, exclusive products and services from TURKEY to its customers world wide.</p>
          <p className="font-display text-3xl font-bold text-accent">14 Years of Experience!</p>
        </div>
      </section>
    </>
  ),
});
