// Only add current deals and client requirements cleared for public display.
export type PublicBrief = {
  title: string;
  area: string;
  description: string;
};

export const currentDeals: PublicBrief[] = [];
export const clientSearches: PublicBrief[] = [];
