import { useEffect } from "react";

type SiteLang = { get: () => string; set: (lang: string) => void };

// The site-wide Arabic/English switch is the source site's own public/i18n.js. It rewrites
// text in the page, so each page calls this from its own component: the effect then runs
// only after that page has hydrated, and again whenever the visitor navigates to it.
export function useSiteLanguage() {
  useEffect(() => {
    const w = window as unknown as { FarhetnaLang?: SiteLang };
    if (w.FarhetnaLang) {
      w.FarhetnaLang.set(w.FarhetnaLang.get());
      return;
    }
    if (document.querySelector("script[data-site-i18n]")) return;
    const script = document.createElement("script");
    script.src = "/i18n.js";
    script.async = true;
    script.dataset["siteI18n"] = "1";
    document.body.appendChild(script);
  }, []);
}
