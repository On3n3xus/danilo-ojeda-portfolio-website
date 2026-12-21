import type { getCurrentDeals } from "./brokerageOpportunities";
import type { wynListings } from "./wynListings";

export const allDeals = {
  transaction: "", location: "", minPrice: "", maxPrice: "", minSize: "", maxSize: "",
};
type Filters = typeof allDeals;
type Listing = (typeof wynListings)[number] | ReturnType<typeof getCurrentDeals>[number];

export function locationOf(listing: Listing) {
  return "location" in listing ? listing.location : `${listing.city}, ${listing.state}`;
}

export const metro = "Twin Cities metro, MN";
const metroMarkets = new Set([metro, "Minneapolis, MN", "Saint Paul, MN", "Burnsville, MN", "Maple Grove, MN", "Shoreview, MN"]);

// A divisible space matches when its advertised range overlaps the requested one.
function overlaps(min: string, max: string, low?: number, high = low) {
  if (!min && !max) return true;
  if (low === undefined || high === undefined) return false;
  return (!max || low <= Number(max)) && (!min || high >= Number(min));
}

export function matchesDeal(listing: Listing, filters: Filters) {
  const location = locationOf(listing);
  if (filters.location === metro && !metroMarkets.has(location)) return false;
  if (filters.location && filters.location !== metro && filters.location !== location) return false;

  const { minPrice, maxPrice, minSize, maxSize } = filters;
  if (invalidRange(minPrice, maxPrice) || invalidRange(minSize, maxSize)) return false;
  if ("kind" in listing) {
    const property = listing.property;
    const businessPrice = property && "businessPrice" in property ? property.businessPrice : listing.businessPrice;
    // Gyu-Kaku has two separate asking prices. Never infer a combined price.
    const matchesPrice =
      (filters.transaction !== "business" && overlaps(minPrice, maxPrice, property?.price))
      || (filters.transaction !== "sale" && overlaps(minPrice, maxPrice, businessPrice));
    const [min, max] = listing.sizeRange ?? [property?.areaSF, property?.areaSF];
    return matchesPrice && overlaps(minSize, maxSize, min, max);
  }
  return overlaps(minPrice, maxPrice, "price" in listing ? listing.price : undefined)
    && overlaps(minSize, maxSize, "size" in listing ? listing.size : undefined);
}

export function invalidRange(min: string, max: string) {
  return Number(min) < 0 || Number(max) < 0 || (max !== "" && Number(min) > Number(max));
}
