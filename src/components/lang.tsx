"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import type { Lang } from "@/lib/content";
import { barePath, localePath } from "@/lib/seo";
import { defaultSite, textsFor, type SiteContent } from "@/lib/site";

const LangCtx = createContext<{ lang: Lang; urlLang: Lang; setLang: (l: Lang) => void }>({
  lang: "en",
  urlLang: "en",
  setLang: () => {},
});
const SiteCtx = createContext<SiteContent>(defaultSite());

type Path = (string | number)[];
/** Owner edit mode: `site` is the draft, shared by every page, so edits show everywhere at once. */
const EditCtx = createContext<{ editing: boolean; setSite: (s: SiteContent) => void; setPath: (p: Path, v: string) => void }>({ editing: false, setSite: () => {}, setPath: () => {} });

export function LangProvider({
  site: initial,
  lang: urlLang,
  children,
}: {
  site: SiteContent;
  lang: Lang;
  children: ReactNode;
}) {
  const router = useRouter();
  const path = usePathname();
  // the URL decides the language; only while editing does the switch flip it in place, so a draft is never lost
  const [editLang, setEditLang] = useState<Lang | null>(null);
  const [site, setSite] = useState(initial);
  const [editing, setEditing] = useState(false);
  const setPath = useCallback((p: Path, v: string) => {
    setSite((s) => {
      const n = structuredClone(s);
      let o = n as unknown as Record<string | number, unknown>;
      p.slice(0, -1).forEach((k) => (o = o[k] as Record<string | number, unknown>));
      o[p[p.length - 1]] = v;
      return n;
    });
  }, []);
  const lang = (editing && editLang) || urlLang;
  const setLang = useCallback(
    (l: Lang) => {
      if (editing) {
        setEditLang(l);
        document.documentElement.lang = l;
      } else if (l !== urlLang) {
        router.push(localePath(l, barePath(path)) + window.location.hash);
      }
    },
    [editing, urlLang, path, router],
  );

  useEffect(() => {
    try {
      // read after hydration, reading storage during render would mismatch the server HTML
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (sessionStorage.getItem("adminPw")) setEditing(true);
    } catch {}
  }, []);

  return (
    <SiteCtx.Provider value={site}>
      <LangCtx.Provider value={{ lang, urlLang, setLang }}>
        <EditCtx.Provider value={{ editing, setSite, setPath }}>{children}</EditCtx.Provider>
      </LangCtx.Provider>
    </SiteCtx.Provider>
  );
}

export function useEdit() {
  return useContext(EditCtx);
}

export function useLang() {
  const { lang, urlLang, setLang } = useContext(LangCtx);
  const site = useContext(SiteCtx);
  const t = useMemo(() => textsFor(site, lang), [site, lang]);
  /** An internal link in the page's own language: "/courses" becomes "/bn/courses" on Bangla pages. */
  const href = useCallback((p: string) => localePath(urlLang, p), [urlLang]);
  return { lang, setLang, t, site, href };
}
