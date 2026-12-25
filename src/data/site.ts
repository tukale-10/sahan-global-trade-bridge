import heroPortAsset from "@/assets/port-terminal.jpg.asset.json";
import logisticsAsset from "@/assets/steel-warehouse.jpg.asset.json";
import projectsAsset from "@/assets/power-generator.jpg.asset.json";
import consultingAsset from "@/assets/boardroom-consulting.jpg.asset.json";
import telecomTowerAsset from "@/assets/corporate-office-lobby.jpg.asset.json";
import waterPumpingAsset from "@/assets/water-treatment.jpg.asset.json";
import airportFuelAsset from "@/assets/fuel-storage-tanks.jpg.asset.json";
import furnitureFactoryAsset from "@/assets/furniture-workshop.jpg.asset.json";
import waterBottlingAsset from "@/assets/water-bottling-line.jpg.asset.json";
import stadiumTurfAsset from "@/assets/stadium-pitch.jpg.asset.json";
import kowkabSteelAsset from "@/assets/kowkab-steel-partner.png.asset.json";
import agabsoorAsset from "@/assets/agabsoor-building-material-partner.png.asset.json";

const partnerLogos = import.meta.glob<{ url: string }>("@/assets/partner-logo-*.png.asset.json", { eager: true, import: "default" });

// Photos recovered from the original site are stored as assets; anything not recovered uses a fallback.
const recovered = import.meta.glob<{ url: string }>("@/assets/legacy/*.asset.json", { eager: true, import: "default" });
const found = (path: string) => recovered[`/src/assets/legacy/${path.replaceAll("/", "-")}.asset.json`]?.url;
const u = (path: string, fallback = "") => found(path) ?? fallback;

// Real stock photographs (Pexels) standing in for original photos that could not be recovered.
const stock = import.meta.glob<{ url: string }>("@/assets/stock/*.asset.json", { eager: true, import: "default" });
const px = (name: string) => stock[`/src/assets/stock/${name}.jpg.asset.json`]?.url ?? "";
const pxs = (...names: string[]) => names.map(px).filter(Boolean);
// Recovered originals win; otherwise use the named stock photos.
const gx = (base: string, names: string[], fallback: string[]) => {
  const original = names.map((n) => found(`${base}/${n}`)).filter((url): url is string => Boolean(url));
  return original.length ? original : pxs(...fallback);
};

// Photos supplied by Sahan. Served from public/photos so their addresses stay stable when staff save a record.
const own = (name: string) => `/photos/${name}.jpg`;

export const kitchenGallery = [
  "kitchen-cooking-island",
  "kitchen-chefs-range",
  "kitchen-induction-line",
  "kitchen-copper-cookware",
  "kitchen-combi-ovens",
  "kitchen-prep-station",
].map(own);

export const editorialPhotos = {
  heroPort: heroPortAsset.url,
  logistics: logisticsAsset.url,
  projects: projectsAsset.url,
  consulting: consultingAsset.url,
  telecomTower: telecomTowerAsset.url,
  waterPumping: waterPumpingAsset.url,
  airportFuel: airportFuelAsset.url,
  furnitureFactory: furnitureFactoryAsset.url,
  waterBottling: waterBottlingAsset.url,
  stadiumTurf: stadiumTurfAsset.url,
  steelYard: px("steel-sections-crane"),
  freight: px("flatbed-trailer"),
  office: px("office-workstations"),
  powerSupply: px("substation"),
  commercialKitchen: own("kitchen-cooking-island"),
};

export const company = {
  name: "Sahan Export LLC",
  logo: u("2024/12/logo-horisontal-1-1.png"),
  phone: "+90 (212) 5349344",
  fax: "+90 (212) 5349344",
  email: "info@sahanexport.com",
  address:
    "Molla Gürani Mah. Sadi Çeşmesi Sok. Başak İş Merk. No: 25 Kat: 2 Daire: 21 / 34093 Fatih / İstanbul",
  social: {
    facebook: "https://www.facebook.com/sahanexport",
    x: "https://x.com/sahanexport",
    linkedin: "https://tr.linkedin.com/company/sahan-export-ltd-sti",
  },
  map: "https://maps.google.com/?cid=17272007896848992381",
};

export const heroImage = u("2024/12/pexels-photo-3840441.jpeg");
export const heroSlides = [
  u("2024/12/pexels-photo-3840441.jpeg"),
  u("2024/12/ANA-EKRAN-TASITLAR.png"),
  u("2024/12/ANA-EKRAN-DEMIR-CELIK.gif"),
  u("2024/12/ANA-EKRAN-DEMIR.jpg"),
  u("2024/12/elektrik-1.png"),
  u("2024/12/ruzgar.png"),
];

export const staff = [
  { name: "Refik BOZTEPE", role: "Export & Operation Executive", email: "export@sahanexport.com", phones: ["+90 544 371 11 94"] },
  { name: "Abdirasak ALIMAD", role: "", email: "alimad@sahanexport.com", phones: ["+90 507 651 99 22"] },
  { name: "Abdinur AHMED", role: "Sales & Marketing Executive", email: "export2@sahanexport.com", phones: ["+90 552 211 13 60"] },
  { name: "A.Yusuf OSMAN", role: "", email: "yusuf@sahanexport.com", phones: ["+90 532 219 12 59"] },
  { name: "Hasan Kafi MOHAMED", role: "Managing Director", email: "hasan@sahanexport.com", phones: ["+90 553 309 09 04"] },
  { name: "Abdirashid OMAR", role: "", email: "omar@sahanexport.com", phones: ["+90 542 550 12 40", "+251 92 928 8409"] },
];

export const corporate = [
  { to: "/about", title: "About Us", summary: "Istanbul-based export & supply company founded in 2012.", img: u("2024/12/Adsiz-tasarim-2-3.png") },
  { to: "/mission-vision", title: "Mission & Vision", summary: "Win-to-win trade built on reliability and market insight.", img: u("2024/12/Adsiz-tasarim-3-1.png") },
  { to: "/our-difference", title: "Our Difference", summary: "Factory-direct sourcing, flexibility, and end-to-end care.", img: u("2024/12/Adsiz-tasarim-4-1.png") },
  { to: "/brands-certificates", title: "Our Brands & Certificates", summary: "Turkish tax, İMMİB membership, and trademark records.", img: u("2024/12/Adsiz-tasarim-5-1.png") },
] as const;

export type Block = { heading?: string; items?: string[]; text?: string };
export type Sector = {
  slug: string;
  title: string;
  tagline?: string;
  intro: string[];
  blocks: Block[];
  gallery: string[];
  cards?: { title: string; img: string; product?: string }[];
  note?: string;
};

const g = (base: string, names: string[]) => names.map((n) => found(`${base}/${n}`)).filter((url): url is string => Boolean(url));

export const sectors: Sector[] = [
  {
    slug: "construction-materials",
    title: "Construction Materials",
    tagline: "Steel products",
    intro: ["A full range of steel products for construction and industry, exported from Türkiye."],
    blocks: [],
    gallery: [],
    cards: [], // filled from products below
  },
  {
    slug: "agricultural-equipments",
    title: "Agricultural Equipments",
    tagline: "Greenhouse materials | Farm machineries | Irrigation systems",
    intro: [
      "Sahan Export ltd provides farm tools and equipment that are utilized for various tasks on a farm, from planting to protecting, from fertilization to harvest. Our products meet customer needs in terms of functionality, affordability, quality, size, and capacities.",
      "Among the equipment that Sahan offers are;",
    ],
    blocks: [
      { heading: "Farm machineries", items: ["Soil processing machines", "Seed drill machines", "Spraying machines", "Harvester machines"] },
      { heading: "Irrigation systems", items: ["Linear İrrigation System", "Center Pivot System"] },
      { heading: "Greenhouse materials" },
    ],
    gallery: [own("greenhouse-multispan"), own("irrigation-pivot-aerial"), own("irrigation-pivot-field"), ...pxs("field-sprayer", "tractor-spraying", "tractor-spreader")],
  },
  {
    slug: "electric-materials",
    title: "Electric Materials",
    tagline: "Power plant system and installation | Solar energy systems",
    intro: [
      "Sahan Export Ltd. has been working for 13 years in the electrical equipment service department and deals with all the equipment intended to complete the electrical projects until it is finished.",
      "It has also implemented more than 5 large-scale projects that include power lighting, installation of machines and industrial projects.",
    ],
    blocks: [
      {
        heading: "Among the sectors in which Sahan export Ltd operates",
        items: ["Power plant system and installation", "Generators", "Transmission lines and wires", "Electrical materials", "Industrial machine equipment’s", "Solar energy systems"],
      },
    ],
    gallery: gx("2025/01", ["1-2.png", "2-2.png", "3-2.png", "4-2.png", "5-2.png", "6-2.png"], ["cable-reels", "substation", "switchyard", "control-panels"]),
  },
  {
    slug: "foodstuffs-consumer-products",
    title: "Foodstuffs & Consumer Products",
    intro: [
      "SAHAN FOREIGN TRADE has been in the business of FOOD sector, established with the intent to serve the east african Community.",
      "Over the last 13 years the firm has enjoyed substantial growth, especially in the Ethiopia and somalia.",
    ],
    blocks: [],
    gallery: gx("2025/01", ["1.png", "2.png", "3.png", "4.png", "5.png", "6.png"], ["flour-sacks", "supermarket-aisle", "goods-warehouse", "pasta-jars"]),
  },
  {
    slug: "home-office-school-furnitures",
    title: "Home, Office & School Furnitures",
    intro: [
      "With our durable and attractive furniture options, you will experience a place of comfort and style with quality and cost-effectiveness.",
      "Here is a list of some typical pieces of furniture that Sahan export ltd. offers for offices, schools, and homes:",
    ],
    blocks: [
      { heading: "Office equipment", text: "Desks, chairs, file cabinets, bookcases, conference tables, ergonomic accessories, reception desks, and office partitions." },
      { heading: "School furniture", text: "Desks, chairs, bookcases, blackboards, whiteboards, science lab tables, and student lounge furniture." },
      { heading: "Furniture for the home", text: "Sofas, chairs, coffee tables, dining tables, beds, nightstands, entertainment centers, rugs, lamps, and storage options (bookcases, storage ottomans, etc.)" },
    ],
    gallery: gx("2025/01", ["1-1.png", "2-1.png", "3-1.png", "4-1.png", "5-1.png", "6-1.png", "7.png", "8.png", "9.png"], ["office-desks", "classroom-desks", "living-room", "study-room", "modern-living-room", "office-workstations"]),
    note: "Contact us for hundreds of different types of products and catalogues.",
  },
  {
    slug: "tanker-trailer",
    title: "Tanker and Trailers",
    intro: [],
    blocks: [],
    gallery: [],
    cards: [
      { title: "Petrol Tanker", img: u("2025/01/crop-0-0-1280-960-0-sahan-petrol-tanker-treyler.jpg", px("fuel-tanker")) },
      { title: "LPG Tanker", img: u("2025/01/tanker-dis-ticaret-firmasi-1.jpg", px("polished-tanker")) },
      { title: "Lowbed", img: u("2025/01/lowbed-dis-ticaret-firmasi-5.jpg", px("lowbed-trailer")) },
      { title: "Tipper", img: own("trailer-tipper") },
      { title: "Multi Cargo Carrier", img: own("trailer-dropside") },
      { title: "Flatbed", img: u("2025/01/flatbed-dis-ticaret-firmasi-1.jpg", px("flatbed-trailer")) },
    ],
  },
];

export type Spec = { label: string; value: string };
export type Variant = { title?: string; specs: Spec[]; note?: string; gallery: string[] };
export type Product = { slug: string; title: string; subtitle: string; thumb: string; variants: Variant[] };
const s = (...p: [string, string][]) => p.map(([label, value]) => ({ label, value }));

export const products: Product[] = [
  {
    slug: "deformed-reinforcing-steel-bars", title: "Deformed Reinforcing Steel Bars", subtitle: "Steel Bar", thumb: u("2024/12/crop-0-0-436-280-0-1-3.png", px("rebar-stacked")),
    variants: [{ specs: s(["Length", "6 Meters up to 16 Meters"], ["Dimension", "Once folded bundles available"], ["Diameters Range", "Ø 8 mm – Ø 50 mm"], ["Lengths Range", "6 mt – 18 mt"]), gallery: gx("2024/12", ["1-4.png", "2-5.png", "3-5.png", "4-4.png"], ["rebar-stacked", "rebar-bundle", "rebar-closeup", "rebar-site"]) }],
  },
  {
    slug: "flat-products", title: "Flat Products", subtitle: "Steel Products", thumb: u("2024/12/2-4.png", px("hot-rolled-coils")),
    variants: [
      { specs: s(["Size", "12x4mm – 100x12mm"], ["Length", "6000mm – 12000mm"]), note: "Also available as “Hot Dipped Galvanized” and Sand Blasted & painted", gallery: gx("2024/12", ["1-5.png", "2-6.png"], ["steel-sheets-warehouse"]) },
      { title: "Hot Rolled Sheets", specs: s(["Thickness", "1.30mm – 50.00mm"], ["Width", "1000mm – 1500mm – 2000mm"], ["Length", "2000mm – 12000mm"]), gallery: pxs("hot-rolled-coils") },
      { title: "Cold Rolled Sheets", specs: s(["Thickness", "0.30mm – 2.00mm"], ["Width", "1000mm – 1500mm"], ["Length", "2000mm – 6000mm"]), gallery: pxs("cold-rolled-coil") },
    ],
  },
  {
    slug: "round-tube-products", title: "Round Tube Products", subtitle: "Steel Products : ROUND TUBES", thumb: u("2024/12/3-4.png", px("round-tubes")),
    variants: [{ specs: s(["Diameter", "Ø 16mm – Ø 165mm"], ["Thickness", "0.60mm – 6.00mm"], ["Length", "4000mm – 12000mm"]), note: "Also available as “Galvanized”", gallery: gx("2024/12", ["1-6.png", "2-7.png", "3-6.png"], ["round-tubes", "tube-racks", "pipe-warehouse"]) }],
  },
  {
    slug: "square-tubes", title: "Square Tubes", subtitle: "Steel Products", thumb: u("2024/12/4-3.png", px("tubing-shelves")),
    variants: [{ specs: s(["Size", "20x20mm – 200x200mm"], ["Thickness", "0.60mm – 10.00mm"], ["Length", "4000mm – 12000mm"]), gallery: gx("2024/12", ["1-7.png", "2-8.png", "3-7.png"], ["tubing-shelves", "steel-sections-crane"]) }],
  },
  {
    slug: "rectangular-tubes", title: "Rectangular Tubes", subtitle: "Steel Products", thumb: u("2024/12/5-4.png", px("steel-sections-bundles")),
    variants: [{ specs: s(["Size", "20x30mm – 250x200mm"], ["Thickness", "0.60mm – 10.00mm"], ["Length", "4000mm – 12000mm"]), note: "Also available as “Galvanized”", gallery: gx("2024/12", ["1-8.png", "2-9.png", "3-8.png", "4-5.png"], ["steel-sections-bundles", "steel-sections-yard"]) }],
  },
  {
    slug: "equal-angle-bars", title: "Equal Angle Bars", subtitle: "Steel Products", thumb: u("2024/12/6-3.png", px("angle-bars")),
    variants: [{ specs: s(["Size", "20x20mm – 120x120mm"], ["Thickness", "2.50mm – 12.00mm"], ["Length", "6000mm – 12000mm"]), note: "Also available as hot dipped galvanized and sand blasted & painted", gallery: gx("2024/12", ["1-9.png", "2-10.png", "3-9.png"], ["angle-bars"]) }],
  },
  {
    slug: "square-bars", title: "Square Bars", subtitle: "Steel Products", thumb: u("2024/12/7-3.png", px("steel-bars-bundle")),
    variants: [{ specs: s(["Size", "7x7mm – 25x25mm"], ["Length", "6000mm – 12000mm"]), note: "Also available as “Hot Dipped Galvanized” and Sand Blasted & Painted", gallery: gx("2024/12", ["1-10.png", "2-11.png"], ["steel-bars-bundle"]) }],
  },
  {
    slug: "round-steel-bar", title: "Round Steel Bar", subtitle: "Steel Products", thumb: u("2024/12/8-3.png", px("steel-bars-yard")),
    variants: [{ specs: s(["Diameter", "5.0mm – 32.00mm"], ["Length", "6000mm – 12000mm"]), note: "Also available as “Hot Dipped Galvanized” and Sand Blasted & Painted", gallery: gx("2024/12", ["1-11.png", "2-12.png", "3-10.png"], ["steel-bars-yard", "wire-rod-coils"]) }],
  },
  {
    slug: "chequered-steel-plate", title: "Chequered Steel Plate", subtitle: "Steel Products", thumb: u("2024/12/9-3.png", px("tear-drop-plate")),
    variants: [
      { title: "Chequered Steel Plate (Tear Drop Pattern)", specs: s(["Thickness", "1.50mm – 16.00mm"], ["Width", "1000mm – 1500mm"], ["Length", "2000mm – 12000mm"]), note: "Also available as “Hot Dipped Galvanized”", gallery: gx("2024/12", ["1-12.png", "2-13.png", "3-11.png"], ["tear-drop-plate"]) },
      { title: "Chequered Steel Plate (Diamond Pattern)", specs: s(["Thickness", "1.50mm – 16.00mm"], ["Width", "1000mm – 1500mm"], ["Length", "2000mm – 12000mm"]), note: "Also available as “Hot Dipped Galvanized”", gallery: gx("2024/12", ["1-13.png", "2-14.png", "3-12.png"], ["diamond-plate"]) },
    ],
  },
];

export const certificates = g("2024/12", ["tax.png", "immib-uyelik.png", "faaliyet-belgesi.png", "marka-tescil.png"]);

export const homeSectors = [
  { slug: "construction-materials", title: "Construction Materials", summary: "Rebar, flat steel, plates, angles, bars & structural tubes.", img: u("2024/12/SAHAN-DEMIR.png") },
  { slug: "agricultural-equipments", title: "Agricultural Equipments", summary: "Farm machinery, greenhouses & complete irrigation systems.", img: u("2024/12/SAHAN-TRAKTOR.png") },
  { slug: "foodstuffs-consumer-products", title: "Foodstuffs & Consumer Products", summary: "Bulk staple foods, beverages & household consumer goods.", img: u("2024/12/Adsiz-tasarim-14.png") },
  { slug: "home-office-school-furnitures", title: "Home, Office & School Furnitures", summary: "Turnkey furnishing for residential, commercial & school spaces.", img: u("2024/12/Adsiz-tasarim-30.png") },
  { slug: "tanker-trailer", title: "Tankers and Trailers", summary: "Fuel, LPG & water tankers plus heavy-duty semi-trailers.", img: u("2024/12/SAHAN-TANKER.png") },
  { slug: "electric-materials", title: "Electric Materials", summary: "Cables, switchgear, transformers & project power equipment.", img: u("2024/12/SAHAN-ELEKTRIK.png") },
];
export const partners = [...["somgas:3", "premier bank:11", "golis:10", "tameer:9", "rayans:8", "agabsoor:7", "daryeel:6", "rays:5", "towfiq:4", "nugaal:2", "sagal:1"].map((p) => {
  const [name, n] = p.split(":");
  if (name === "agabsoor") return { name: "Agabsoor Building Material", img: agabsoorAsset.url };
  return { name: name ?? "", img: partnerLogos[`/src/assets/partner-logo-${n ?? ""}.png.asset.json`]?.url ?? "" };
}), { name: "Kowkab Steel", img: kowkabSteelAsset.url }];
export const values = [
  { title: "Integrity", summary: "Honest commitments on every contract and tender.", img: u("2024/12/Adsiz-tasarim-27.png") },
  { title: "Transparency", summary: "Clear pricing, documentation, and shipment updates.", img: u("2024/12/Adsiz-tasarim-28.png") },
  { title: "Quality", summary: "Verified Turkish manufacturers and strict inspection.", img: u("2024/12/Adsiz-tasarim-29.png") },
];

export const differencePillars = [
  { title: "Professional", description: "International trade is all about timing. SAHAN guarantees an efficient, professional process backed by 14+ years of export and procurement experience." },
  { title: "Flexibility", description: "Strong relationships with Turkish suppliers and freight forwarders give you more sourcing options and better commercial terms." },
  { title: "Understanding", description: "We build long-term partnerships — supporting you before, during, and well after delivery because we understand your market." },
  { title: "Directly", description: "We work directly as part of the factory network to protect your margin, so working with Sahan means working directly with the source." },
] as const;

export const processSteps = [
  { step: "01", title: "Factory-Direct Sourcing", description: "We match your specifications directly with vetted Turkish manufacturers for optimal pricing and capacity." },
  { step: "02", title: "Tendering & Quality Control", description: "Full technical documentation, bid preparation, and pre-shipment inspection before anything leaves the plant." },
  { step: "03", title: "Customs & Export Clearance", description: "Our Istanbul operations desk handles export licensing, certificates of origin, and customs formalities." },
  { step: "04", title: "Global Maritime Delivery", description: "Coordinated sea, air, and overland freight right to your destination port or project site." },
] as const;
export const aboutImg = u("2024/12/sahanaboutus.png");
export const talkImg = u("2024/12/ithalat-ihracat-firmasi-1-e1735224499258.jpg");
export const pageImgs = { about: u("2024/12/sahan-gif.gif"), mission: u("2024/12/missionvision.gif", u("2024/12/sahanaboutus.png")), difference: u("2024/12/sahangif1.gif", editorialPhotos.consulting), contact: u("2024/12/import-export-istanbul-company.jpg"), services: u("2024/12/services-2.png", px("tube-racks")) };
export const servicesContent = {
  title: "Our Services",
  intro:
    "Sahan provides a range of services to its customers, our services grow in accordance with the market needs and customers 'preferences. Currently, our main services are Import and Export Services, Project and Business Consulting services, Furnishing Hotels, Hospital and Residential projects and Installation and Coordination of small and medium scale factories.",
  items: [
    "Export and Import Services",
    "Procurement, Sourcing and Supply",
    "Projects and Business Consultancy",
    "Logistics and Customs Clearance",
    "Hotel, Restaurant, Cafe “HORECA” Projects completion",
    "Procurement and Supply of all types of machineries for factories.",
  ],
};

export type TrackRecordItem = {
  title: string;
  location: string;
  category: string;
  photo: keyof typeof editorialPhotos;
  details: string[];
};

export const newsContent = {
  title: "News",
  description: "Company news and updates from Sahan Export.",
  emptyTitle: "No news published yet",
  emptyDescription: "Check back for company announcements and updates.",
};

export const trackRecord: TrackRecordItem[] = [
  {
    title: "Golis Tower Furnishing – Bosaso",
    location: "Bosaso, Somalia",
    category: "Telecommunications",
    photo: "telecomTower",
    details: [
      "Golis is a leading telecommunication company in north east Somalia region known Puntland. We supplied to Golis from A to Z equipment required by its Tower which is built in Bossaso Somalia. Also, we worked with Golis in the installation of antenna towers.",
    ],
  },
  {
    title: "Somali Regional Water Supply Project – Somali Regional State of Ethiopia",
    location: "Jijiga, Ethiopia",
    category: "Water Infrastructure",
    photo: "waterPumping",
    details: [
      "This was a government project which we have supplied all the necessary materials of the project including GRP pipes, water pumps, fittings, electrical materials and accessories in 2014.",
      "Somali Regional Water Resource Development Bureau Jijiga",
    ],
  },
  {
    title: "Furat Water Factory – Gaalkacyo",
    location: "Gaalkacyo, Somalia",
    category: "Water Production",
    photo: "waterBottling",
    details: [
      "The factory delivers potable water to Galkayo residents; thus, it is the lifeline of thousands of people. In the early stages of the establishment, we had the role of the coordination and the management of the factory installation.",
    ],
  },
  {
    title: "Daryeel İndustries Furniture Factory – Hargeisa",
    location: "Hargeisa, Somalia",
    category: "Industrial Consultancy",
    photo: "furnitureFactory",
    details: [
      "Daryeel is medium sized company that produces home furniture and exports its products to across Somalia. We are enormously proud to be consulted in the development stage until we are given the responsibility of the factory installation.",
    ],
  },
  {
    title: "Bosaso Airport Jet Fueling Project",
    location: "Bosaso, Somalia",
    category: "Aviation Fueling",
    photo: "airportFuel",
    details: [
      "We are given the project of operationalization the fueling department in the Bosaso Airport, we supplied to the department the required equipment and the man power. The project was successfully completed.",
    ],
  },
  {
    title: "Kismaayo Stadium Green Rogue Project",
    location: "Kismaayo, Somalia",
    category: "Stadium Landscaping",
    photo: "stadiumTurf",
    details: [
      "After we contested among other firms, we are entrusted in supplying the Green Rogue to the Kismayo Stadium.",
    ],
  },
  {
    title: "Submersible Water Pump and Generator Tender",
    location: "East Africa",
    category: "Supply Tender",
    photo: "powerSupply",
    details: ["Submersible Water pumps and Generators tender"],
  },
];
