import type { Language } from "../language";

export const emailAddress = "danilo@wyngroup.com";

export function inquiryBody(prompts: readonly string[], lang: Language) {
  return [lang === "es" ? "Hola, Danilo:" : "Hi Danilo,", "", ...prompts, ""].join("\r\n");
}

export function inquiryEmail(subject: string, prompts: readonly string[] = [], lang: Language = "en") {
  const url = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}`;
  if (prompts.length === 0) return url;
  return `${url}&body=${encodeURIComponent(inquiryBody(prompts, lang))}`;
}

export const ownerInquiry = inquiryEmail("Twin Cities investment property inquiry", [
  "Property address or listing link:",
  "Decision I’m weighing:",
  "My timing:",
]);

export const tenantInquiry = inquiryEmail("Twin Cities space requirement inquiry", [
  "Business or intended use:",
  "Preferred area:",
  "Approximate square footage:",
  "Target move-in date:",
]);

export const ownerInquiryEs = inquiryEmail("Consulta sobre una propiedad de inversión en las Ciudades Gemelas", [
  "Dirección de la propiedad o enlace al anuncio:",
  "Decisión que estoy considerando:",
  "Plazo previsto:",
], "es");

export const tenantInquiryEs = inquiryEmail("Búsqueda de un local en las Ciudades Gemelas", [
  "Negocio o uso previsto:",
  "Zona de preferencia:",
  "Superficie aproximada en pies cuadrados:",
  "Fecha prevista de ocupación:",
], "es");
