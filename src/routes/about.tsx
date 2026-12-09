import { createFileRoute } from "@tanstack/react-router";
import { meta, PageHero } from "@/components/site/Layout";
import { editorialPhotos, pageImgs } from "@/data/site";

export const Route = createFileRoute("/about")({
  head: () => meta("About Us", "Sahan Export LLC, founded 2012 in Istanbul: export, import, procurement and supply with 14 years of experience.", pageImgs.about),
  component: () => (
    <>
      <PageHero title="About us" subtitle="Who we are? Istanbul-based global procurement & supply since 2012." image={editorialPhotos.heroPort} />
      <section className="mx-auto grid max-w-7xl items-start gap-12 px-4 py-20 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <img src={pageImgs.about} alt="Sahan Export" className="w-full rounded-2xl border bg-card shadow-lg" />
          <img src={editorialPhotos.consulting} alt="Istanbul trade office" loading="lazy" className="aspect-[16/10] w-full rounded-2xl object-cover shadow-md" />
        </div>
        <div className="space-y-5 leading-relaxed text-muted-foreground lg:col-span-7">
          <div className="grid grid-cols-3 gap-3 rounded-2xl border bg-secondary/70 p-4 text-center">
            <div><p className="font-display text-xl font-extrabold text-primary">2012</p><p className="text-xs">Founded in Istanbul</p></div>
            <div><p className="font-display text-xl font-extrabold text-primary">831553</p><p className="text-xs">Commercial Registry</p></div>
            <div><p className="font-display text-xl font-extrabold text-accent">14+ Yrs</p><p className="text-xs">Export Experience</p></div>
          </div>
          <p>SAHAN Export LLC was founded in <strong className="text-foreground">23/08/2012</strong>, registered under the Turkish commercial registry No. 831553, and tax No. <strong className="text-foreground">7390498550</strong>, which is based at Molla Gürani Mahallesi Sadiçeşmesi Sok. Başak İş Merk. No:25 Kat:2 D:21 Fatih Istanbul TURKIYE.</p>
          <p>SAHAN is an Export/import, procurement and supply company with professional sourcing, consulting and logistic capabilities, delivering a complete single source procurement and export solutions to its customers worldwide.</p>
          <p>SAHAN undertakes the procurement of any project, but since 2012 it has specialized in some key sectors and has more than 14 years of experience: Foodstuffs, Construction materials, Electrical materials, Tanks &amp; Trailers, Hotel, Restaurant and Cafe “<strong className="text-foreground">HORECA</strong>” equipment, Furniture “Home, Office &amp; School”, Agricultural equipments, all types of Machines “factories” and all kinds of Project completion solutions.</p>
          <p>SAHAN is a Global Procurement &amp; Supply Chain Solutions provider focused on bringing high quality, exclusive products and services from TURKEY to its customers world wide.</p>
          <p className="pt-2 font-display text-3xl font-extrabold text-accent">14 Years of Experience!</p>
        </div>
      </section>
    </>
  ),
});
