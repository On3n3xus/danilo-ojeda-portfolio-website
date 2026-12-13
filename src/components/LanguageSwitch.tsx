import { useEffect, useState, type ReactNode } from "react";
import { pageHref, type Language } from "../language";

export default function LanguageSwitch({ path, lang, icon }: { path: string; lang: Language; icon?: ReactNode }) {
  const other = lang === "en" ? "es" : "en";
  const [suffix, setSuffix] = useState("");
  useEffect(() => {
    const sync = () => setSuffix(window.location.search + window.location.hash);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <a className="language-switch" lang={other} hrefLang={other}
      href={pageHref(path, other) + suffix}>
      {icon}{other === "es" ? "Español" : "English"}
    </a>
  );
}
