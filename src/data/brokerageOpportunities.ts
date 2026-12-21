import type { Language } from "../language";

// Only add current deals and client requirements cleared for public display.

export type PublicBrief = {
  title: string;
  area: string;
  description: string;
};

type DealCopy = PublicBrief & { category: string; terms?: string };
type SearchCopy = PublicBrief & { size?: string; budget?: string; timing?: string };

// Source: the WYN offering linked on the deal. Area is gross leasable area, not vacancy.
const nicollet = {
  id: "2524-nicollet",
  price: 1550000,
  areaSF: 7560,
  tour: "https://my.matterport.com/show/?m=FZdm9EFr8Rj",
  brochure: "https://drive.google.com/file/d/1B0kq7s_69SMBC7EI11VP0nlOkRRQ-lDT/view",
  photos: [
    { file: "exterior", en: "Nicollet Avenue entrance", es: "Entrada por Nicollet Avenue" },
    { file: "dining", en: "Dining room", es: "Comedor" },
    { file: "bar-counter", en: "Bar and seating", es: "Bar y mesas" },
    { file: "bar", en: "Bar counter", es: "Barra" },
    { file: "hall", en: "Event hall", es: "Salón de eventos" },
    { file: "kitchen", en: "Commercial kitchen", es: "Cocina comercial" },
    { file: "restroom", en: "Restroom", es: "Baño" },
  ].map(({ file, ...label }) => ({ ...label, src: "/images/nicollet/" + file + ".webp", width: 1280, height: 1707 })),
};

// WYN quotes the business and the real estate separately. Combined pricing is by inquiry.
const gyuKaku = {
  id: "gyu-kaku",
  businessPrice: 350000,
  price: 2250000,
  areaSF: 6800,
  memorandum: "https://gyu-kaku-om-and-deal-room.lovable.app/downloads/gyu-kaku-offering-memorandum.pdf",
  financials: "https://gyu-kaku-om-and-deal-room.lovable.app/nda",
  photos: [
    { file: "exterior-night", en: "Lyndale Avenue at night", es: "Fachada de noche", width: 1600, height: 1200 },
    { file: "mural", en: "Tableside grills", es: "Parrillas en las mesas", width: 1100, height: 825 },
    { file: "dining", en: "Main dining room", es: "Comedor principal", width: 1448, height: 1086 },
    { file: "booths", en: "Window booths", es: "Mesas junto a la ventana", width: 1100, height: 825 },
    { file: "bar", en: "Lower-level bar", es: "Bar de la planta inferior", width: 1100, height: 825 },
    { file: "lounge", en: "Lounge seating", es: "Zona de descanso", width: 1100, height: 825 },
    { file: "dining-long", en: "Dining room aisle", es: "Pasillo del comedor", width: 825, height: 1100 },
    { file: "dining-3", en: "Grill tables", es: "Mesas con parrilla", width: 1100, height: 825 },
    { file: "exterior-day", en: "Daytime exterior", es: "Fachada de día", width: 1448, height: 1086 },
  ].map(({ file, ...photo }) => ({ ...photo, src: "/images/gyu-kaku/" + file + ".webp" })),
};

export type PropertyMedia = typeof nicollet | typeof gyuKaku;

const deals: {
  kind: "business" | "business-and-property" | "property" | "lease";
  location: string;
  businessPrice?: number;
  sizeRange?: [number, number];
  id?: string;
  property?: PropertyMedia;
  gallery?: PropertyMedia["photos"];
  contact: string;
  url: string;
  copy: Record<Language, DealCopy>;
}[] = [
  {
    kind: "property",
    location: "Minneapolis, MN",
    property: nicollet,
    contact: "Jay Mawas",
    url: "https://sales.wyngroup.com/2524-nicollet-avenue",
    copy: {
      en: {
        title: "2524 Nicollet Avenue",
        area: "Eat Street, Minneapolis, MN",
        category: "Property for sale",
        description: "A two-story commercial building of approximately 7,560 SF with a kitchen, bar, event hall, and patio. Two upstairs spaces are leased.",
      },
      es: {
        title: "2524 Nicollet Avenue",
        area: "Eat Street, Minneapolis, Minnesota",
        category: "Inmueble en venta",
        description: "Edificio comercial de dos plantas y aproximadamente 7,560 pies cuadrados, con cocina, bar, salón de eventos y patio. Dos espacios de la planta alta están alquilados.",
      },
    },
  },
  {
    kind: "business-and-property",
    location: "Minneapolis, MN",
    property: gyuKaku,
    contact: "Eli Renn",
    url: "https://sales.wyngroup.com/eli-gyu-kaku-minnesota-acquisition",
    copy: {
      en: {
        title: "Gyu-Kaku Japanese BBQ",
        area: "3025 Lyndale Ave S · Lyn-Lake, Minneapolis, MN",
        category: "Business & real estate",
        description: "This operating restaurant has built-in tableside grills, a commercial kitchen and a lower-level bar and lounge.",
        terms: "Separate sales require seller approval. Ask Eli Renn for combined pricing or a tour.",
      },
      es: {
        title: "Gyu-Kaku Japanese BBQ",
        area: "3025 Lyndale Ave S · Lyn-Lake, Minneapolis, Minnesota",
        category: "Negocio e inmueble",
        description: "Restaurante en funcionamiento con parrillas en las mesas y cocina comercial. En la planta inferior hay un bar y un salón.",
        terms: "La venta por separado requiere la aprobación del vendedor. Consulta con Eli Renn el precio por ambos o solicita una visita.",
      },
    },
  },
  {
    kind: "lease",
    location: "Maple Grove, MN",
    sizeRange: [1200, 15000],
    id: "village-at-rush-creek",
    gallery: [
      { file: "002", width: 1600, height: 1066, en: "Retail building exterior", es: "Exterior del edificio comercial" },
      { file: "008", width: 1600, height: 1200, en: "Storefronts and walkway", es: "Escaparates y paso peatonal" },
      { file: "014", width: 1600, height: 1066, en: "Aerial view of the retail development", es: "Vista aérea del centro comercial" },
      { file: "022", width: 1600, height: 1200, en: "Interior during construction", es: "Interior durante la construcción" },
      { file: "005", width: 1600, height: 1091, en: "Architectural reference plan", es: "Plano arquitectónico de referencia" },
    ].map(({ file, ...photo }) => ({ ...photo, src: "/images/rush-creek/" + file + ".webp" })),
    contact: "WYN Group",
    url: "https://www.loopnet.com/Listing/Hy-Vee-Maple-Grove-Multi-Tenant-Retail-Maple-Grove-MN/36371580/",
    copy: {
      en: {
        title: "The Village at Rush Creek",
        area: "Bass Lake Road & County Road 101 · Maple Grove, MN",
        category: "Retail for lease",
        description: "1,200–15,000 SF of retail space advertised in a Hy-Vee-anchored development.",
        terms: "Triple-net (NNN) lease. Contact WYN Group for current availability and lease terms.",
      },
      es: {
        title: "The Village at Rush Creek",
        area: "Bass Lake Road y County Road 101 · Maple Grove, Minnesota",
        category: "Locales comerciales en alquiler",
        description: "Se anuncian entre 1,200 y 15,000 pies cuadrados de espacio comercial en un centro con Hy-Vee como tienda principal.",
        terms: "Contrato de alquiler triple neto (NNN). Consulta con WYN Group la disponibilidad y las condiciones vigentes.",
      },
    },
  },
  {
    kind: "business",
    location: "Twin Cities metro, MN",
    businessPrice: 800000,
    contact: "Eli Renn",
    url: "https://sales.wyngroup.com/eli-nail-supply-distributor-minnesota-acquisition",
    copy: {
      en: {
        title: "Nail supply distributor",
        area: "Twin Cities metro, MN",
        category: "Business for sale",
        description: "A retail and wholesale distributor serving salon professionals across the Upper Midwest from leased warehouse and retail space.",
        terms: "$800,000 for the business and agreed equipment. Inventory is sold separately.",
      },
      es: {
        title: "Distribuidora de productos para uñas",
        area: "Área metropolitana de las Ciudades Gemelas, Minnesota",
        category: "Negocio en venta",
        description: "Distribuidora mayorista y minorista que abastece a profesionales de salones de belleza del norte del Medio Oeste. Opera en una bodega y un local comercial alquilados.",
        terms: "$800,000 por el negocio y el equipo acordado. El inventario se vende por separado.",
      },
    },
  },
];

const searches: {
  kind: "buyer" | "tenant";
  copy: Record<Language, SearchCopy>;
}[] = [
  {
    kind: "buyer",
    copy: {
      en: {
        title: "Second-generation childcare building",
        area: "Minneapolis, Brooklyn Center, Brooklyn Park, or Crystal, MN",
        description: "I’m helping a pre-approved daycare operator buy a building with an existing childcare buildout, preferably with classrooms, child-sized restrooms, and outdoor play space. We welcome listed properties, former daycare centers, and off-market opportunities. The specific address must be confirmed as geographically eligible for Minnesota PROMISE Act funding. A location in one of the target cities alone does not establish eligibility.",
        size: "7,000–8,000 SF",
        budget: "Around $1 million",
        timing: "Ready to move forward when the right building is found",
      },
      es: {
        title: "Edificio ya acondicionado para guardería",
        area: "Minneapolis, Brooklyn Center, Brooklyn Park o Crystal, Minnesota",
        description: "Ayudo a un operador de guardería con financiamiento preaprobado a comprar un edificio ya acondicionado, de preferencia con aulas, baños infantiles y una zona de juegos al aire libre. Consideramos inmuebles anunciados, antiguas guarderías y propiedades fuera del mercado. Hay que confirmar que la dirección exacta esté en una zona elegible para recibir fondos de la Ley PROMISE de Minnesota. Estar en una de estas ciudades no garantiza la elegibilidad.",
        size: "7,000–8,000 pies cuadrados",
        budget: "Alrededor de $1 millón",
        timing: "Listo para avanzar en cuanto encuentre el edificio adecuado",
      },
    },
  },
  {
    kind: "tenant",
    copy: {
      en: {
        title: "Second-generation restaurant space",
        area: "West Twin Cities metro, MN",
        description: "Seeking an existing restaurant space with a commercial kitchen, hood, and grease interceptor. Preferred areas include Wayzata, Minnetonka, Plymouth, Hopkins, Excelsior, Eden Prairie, St. Louis Park, Orono, and Long Lake.",
        size: "4,000–5,000 SF on one floor",
        timing: "Flexible",
      },
      es: {
        title: "Local ya acondicionado para restaurante",
        area: "Zona oeste de las Ciudades Gemelas, Minnesota",
        description: "Se busca un local de restaurante con cocina comercial, campana extractora y trampa de grasa. Las áreas de preferencia incluyen Wayzata, Minnetonka, Plymouth, Hopkins, Excelsior, Eden Prairie, St. Louis Park, Orono y Long Lake.",
        size: "4,000–5,000 pies cuadrados en una sola planta",
        timing: "Flexible",
      },
    },
  },
];

export function getCurrentDeals(lang: Language) {
  return deals.map(({ copy, ...deal }) => ({ ...deal, ...copy[lang] }));
}

export function getClientSearches(lang: Language) {
  return searches.map(({ kind, copy }) => ({ kind, ...copy[lang] }));
}
