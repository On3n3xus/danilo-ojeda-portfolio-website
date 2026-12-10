import type { Language } from "../language";

// Only add current deals and client requirements cleared for public display.

export type PublicBrief = {
  title: string;
  area: string;
  description: string;
};

type DealCopy = PublicBrief & { category: string; terms: string };
type SearchCopy = PublicBrief & { size?: string; budget?: string; timing?: string };

const deals: {
  kind: "business" | "business-and-property" | "property";
  contact: string;
  url: string;
  copy: Record<Language, DealCopy>;
}[] = [
  {
    kind: "business",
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
  {
    kind: "business-and-property",
    contact: "Eli Renn",
    url: "https://sales.wyngroup.com/eli-gyu-kaku-minnesota-acquisition",
    copy: {
      en: {
        title: "Gyu-Kaku Japanese BBQ",
        area: "Lyn-Lake, Minneapolis, MN",
        category: "Business & real estate",
        description: "An operating tableside barbecue restaurant at 3025 Lyndale Ave S. The approximately 6,800 SF building includes a commercial kitchen and a lower-level bar.",
        terms: "$350,000 for the business or $2,250,000 for the real estate. A separate sale requires seller approval. Ask Eli Renn for combined pricing.",
      },
      es: {
        title: "Gyu-Kaku Japanese BBQ",
        area: "Lyn-Lake, Minneapolis, Minnesota",
        category: "Negocio e inmueble",
        description: "Restaurante en funcionamiento con parrillas en las mesas, ubicado en 3025 Lyndale Ave S. El edificio de aproximadamente 6,800 pies cuadrados incluye cocina comercial y bar en el nivel inferior.",
        terms: "$350,000 por el negocio o $2,250,000 por el inmueble. La venta por separado requiere la aprobación del vendedor. Consulta con Eli Renn el precio por ambos.",
      },
    },
  },
  {
    kind: "property",
    contact: "Jay Mawas",
    url: "https://sales.wyngroup.com/2524-nicollet-avenue",
    copy: {
      en: {
        title: "2524 Nicollet Avenue",
        area: "Eat Street, Minneapolis, MN",
        category: "Property for sale",
        description: "A two-story commercial building of approximately 7,560 SF with a kitchen, bar, event hall, and patio. Two upstairs spaces are leased.",
        terms: "$1,550,000 asking price for the property.",
      },
      es: {
        title: "2524 Nicollet Avenue",
        area: "Eat Street, Minneapolis, Minnesota",
        category: "Inmueble en venta",
        description: "Edificio comercial de dos plantas y aproximadamente 7,560 pies cuadrados, con cocina, bar, salón de eventos y patio. Dos espacios de la planta alta están alquilados.",
        terms: "El precio de venta solicitado por el inmueble es de $1,550,000.",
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
