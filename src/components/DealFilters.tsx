import type { Language } from "../language";
import { allDeals, invalidRange, metro } from "../data/dealFilters";

type Filters = typeof allDeals;

export function LocationOptions({ locations, lang }: { locations: string[]; lang: Language }) {
  return <>
    <option value="">{lang === "es" ? "Todas las zonas" : "All locations"}</option>
    {locations.map(location => (
      <option key={location} value={location}>
        {location === metro && lang === "es" ? "Ciudades Gemelas y alrededores" : location}
      </option>
    ))}
  </>;
}

export default function DealFilters({ lang, locations, filters, onChange, total, shown }: {
  lang: Language;
  locations: string[];
  filters: Filters;
  onChange: (filters: Filters) => void;
  total: number;
  shown: number;
}) {
  const es = lang === "es";
  const lease = filters.transaction === "lease";
  const priceInvalid = invalidRange(filters.minPrice, filters.maxPrice);
  const sizeInvalid = invalidRange(filters.minSize, filters.maxSize);
  const hasLimits = filters.minPrice || filters.maxPrice || filters.minSize || filters.maxSize;
  const rangeInput = (key: "minPrice" | "maxPrice" | "minSize" | "maxSize", label: string) => (
    <input aria-label={label} aria-invalid={key.endsWith("Price") ? priceInvalid : sizeInvalid}
      type="number" inputMode="numeric" min="0" name={key}
      value={filters[key]} onChange={event => onChange({ ...filters, [key]: event.target.value })}
      placeholder={key.startsWith("min") ? (es ? "Mín." : "Min") : (es ? "Máx." : "Max")} />
  );
  return (
    <div className="deals-filters" role="search" aria-label={es ? "Filtrar anuncios" : "Filter listings"}>
      <div className="deals-filter-fields">
        <label>
          {es ? "Operación" : "Transaction"}
          <select name="transaction" value={filters.transaction} onChange={event => {
            const transaction = event.target.value;
            const resetPrice = transaction === "lease" ? { minPrice: "", maxPrice: "" } : {};
            onChange({ ...filters, transaction, ...resetPrice });
          }}>
            <option value="">{es ? "Todas" : "All listings"}</option>
            <option value="sale">{es ? "Inmuebles en venta" : "Properties for sale"}</option>
            <option value="lease">{es ? "En alquiler" : "Spaces for lease"}</option>
            <option value="business">{es ? "Negocios en venta" : "Businesses for sale"}</option>
          </select>
        </label>
        <label>
          {es ? "Ubicación" : "Location"}
          <select name="location" value={filters.location}
            onChange={event => onChange({ ...filters, location: event.target.value })}>
            <LocationOptions locations={locations} lang={lang} />
          </select>
        </label>
        <fieldset disabled={lease}>
          <legend>{es ? "Precio de venta ($)" : "Asking price ($)"}</legend>
          <div>
            {rangeInput("minPrice", es ? "Precio mínimo" : "Minimum asking price")}
            {rangeInput("maxPrice", es ? "Precio máximo" : "Maximum asking price")}
          </div>
        </fieldset>
        <fieldset>
          <legend>{es ? "Superficie (pies²)" : "Size (SF)"}</legend>
          <div>
            {rangeInput("minSize", es ? "Superficie mínima" : "Minimum square feet")}
            {rangeInput("maxSize", es ? "Superficie máxima" : "Maximum square feet")}
          </div>
        </fieldset>
      </div>
      <div className="deals-filter-footer">
        <div role="status">
          {priceInvalid || sizeInvalid ? (
            <strong>{es ? "Usa valores de cero en adelante y un máximo igual o superior al mínimo." : "Use zero or more and keep the maximum at least as high as the minimum."}</strong>
          ) : (
            <strong>{es ? `${shown} de ${total} anuncios` : `${shown} of ${total} listings`}</strong>
          )}
          {hasLimits && <span>{es ? "Solo se incluyen anuncios con datos publicados para esos filtros." : "Only listings with published figures for those filters are included."}</span>}
          {lease && <span>{es ? "Consulta con WYN las rentas actuales." : "Contact WYN for current lease rates."}</span>}
        </div>
        <button type="button" onClick={() => onChange(allDeals)}>{es ? "Quitar filtros" : "Clear filters"}</button>
      </div>
    </div>
  );
}
