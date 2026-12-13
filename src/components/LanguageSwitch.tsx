import { useEffect, useState, type ReactNode } from "react";
import { pageHref, type Language } from "../language";

export default function LanguageSwitch({ path, lang, icon }: { path: string; lang: Language; icon?: ReactNode }) {
  const other = lang === "en" ? "es" : "en";
  const label = other === "es" ? "Español" : "English";
  const [suffix, setSuffix] = useState("");
  useEffect(() => {
    const sync = () => setSuffix(window.location.search + window.location.hash);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <a className="language-switch" lang={other} hrefLang={other} aria-label={label}
      href={pageHref(path, other) + suffix}>
      {icon}
      <span className="language-name">{label}</span>
      {icon && <span aria-hidden="true" className="language-code">{other.toUpperCase()}</span>}
    </a>
  );
}
