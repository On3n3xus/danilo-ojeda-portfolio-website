import { useEffect, useState } from "react";
import { pageHref, type Language } from "../language";

export default function LanguageSwitch({ path, lang }: { path: string; lang: Language }) {
  const other = lang === "en" ? "es" : "en";
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <a className="language-switch" lang={other} hrefLang={other}
      href={pageHref(path, other) + window.location.search + hash}>
      {other === "es" ? "Español" : "English"}
    </a>
  );
}
