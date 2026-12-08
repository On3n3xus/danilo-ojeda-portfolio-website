// Only add current deals and client requirements cleared for public display.
export type PublicBrief = {
  title: string;
  area: string;
  description: string;
};

type Deal = PublicBrief & {
  category: string;
  terms: string;
  contact: string;
  url: string;
};

export const currentDeals: Deal[] = [
  {
    title: "Nail supply distributor",
    area: "Twin Cities metro, MN",
    category: "Business for sale",
    description: "A retail and wholesale distributor serving salon professionals across the Upper Midwest from leased warehouse and retail space.",
    terms: "$800,000 for the business and agreed equipment. Inventory is sold separately.",
    contact: "Eli Renn",
    url: "https://sales.wyngroup.com/eli-nail-supply-distributor-minnesota-acquisition",
  },
  {
    title: "Gyu-Kaku Japanese BBQ",
    area: "Lyn-Lake, Minneapolis, MN",
    category: "Business & real estate",
    description: "An operating tableside barbecue restaurant at 3025 Lyndale Ave S. The approximately 6,800 SF building includes a commercial kitchen and a lower-level bar.",
    terms: "$350,000 for the business or $2,250,000 for the real estate. A separate sale requires seller approval. Ask Eli Renn for combined pricing.",
    contact: "Eli Renn",
    url: "https://sales.wyngroup.com/eli-gyu-kaku-minnesota-acquisition",
  },
  {
    title: "2524 Nicollet Avenue",
    area: "Eat Street, Minneapolis, MN",
    category: "Property for sale",
    description: "A two-story commercial building of approximately 7,560 SF with a kitchen, bar, event hall, and patio. Two upstairs spaces are leased.",
    terms: "$1,550,000 asking price for the property.",
    contact: "Jay Mawas",
    url: "https://sales.wyngroup.com/2524-nicollet-avenue",
  },
];

type ClientSearch = PublicBrief & {
  kind: "buyer" | "tenant";
  size?: string;
  budget?: string;
  timing?: string;
};

export const clientSearches: ClientSearch[] = [
  {
    kind: "buyer",
    title: "Second-generation childcare building",
    area: "Minneapolis, Brooklyn Center, Brooklyn Park, or Crystal, MN",
    description: "I’m helping a pre-approved daycare operator buy a building with an existing childcare buildout, preferably with classrooms, child-sized restrooms, and outdoor play space. We welcome listed properties, former daycare centers, and off-market opportunities. The specific address must be confirmed as geographically eligible for Minnesota PROMISE Act funding. A location in one of the target cities alone does not establish eligibility.",
    size: "7,000–8,000 SF",
    budget: "Around $1 million",
    timing: "Ready to move forward when the right building is found",
  },
  {
    kind: "tenant",
    title: "Second-generation restaurant space",
    area: "West Twin Cities metro, MN",
    description: "Seeking an existing restaurant space with a commercial kitchen, hood, and grease interceptor. Preferred areas include Wayzata, Minnetonka, Plymouth, Hopkins, Excelsior, Eden Prairie, St. Louis Park, Orono, and Long Lake.",
    size: "4,000–5,000 SF on one floor",
    timing: "Flexible",
  },
];
