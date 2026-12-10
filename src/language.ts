export type Language = "en" | "es";

export function pageHref(path: string, lang: Language) {
  if (lang === "en") return path;
  return path === "/" ? "/es" : "/es" + path;
}
