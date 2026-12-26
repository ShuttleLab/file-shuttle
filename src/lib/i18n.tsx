"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type Language = "zh" | "en";

export const translations: Record<
  Language,
  Record<string, Record<string, string>>
> = {
  zh: {
    common: {
      appName: "ShuttleLab",
      about: "关于",
      contact: "联系我们",
      tools: "工具",
      sendLargeFiles: "发送大文件",
      temporaryFileSharing: "临时文件分享",
      privacy: "隐私政策",
      terms: "服务条款",
      otherTools: "ShuttleLab 旗下其他产品",
      allRightsReserved: "保留所有权利",
    },
  },
  en: {
    common: {
      appName: "ShuttleLab",
      about: "About",
      contact: "Contact",
      tools: "Tools",
      sendLargeFiles: "Send Large Files",
      temporaryFileSharing: "Temporary File Sharing",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      otherTools: "Other tools by ShuttleLab",
      allRightsReserved: "All rights reserved.",
    },
  },
};

interface I18nContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggle: () => void;
  t: (typeof translations)["zh"];
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  // Default = "en" (SSR / crawler / first client render), matching the overseas
  // English audience. Stored preference / browser language apply after mount.
  const [lang, setLangState] = useState<Language>("en");

  useEffect(() => {
    const stored =
      typeof window !== "undefined"
        ? (localStorage.getItem("lang") as Language | null)
        : null;
    if (stored === "zh" || stored === "en") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLangState(stored);
      document.documentElement.lang = stored === "zh" ? "zh-CN" : "en";
      return;
    }
    // No saved preference → Chinese browsers get zh, everyone else keeps en.
    const browser =
      typeof navigator !== "undefined" ? navigator.language.toLowerCase() : "";
    if (browser.startsWith("zh")) {
      setLangState("zh");
      document.documentElement.lang = "zh-CN";
    }
  }, []);

  const setLang = (next: Language) => {
    setLangState(next);
    if (typeof window !== "undefined") {
      localStorage.setItem("lang", next);
      document.documentElement.lang = next === "zh" ? "zh-CN" : "en";
    }
  };

  const toggle = () => setLang(lang === "zh" ? "en" : "zh");

  const value = useMemo<I18nContextValue>(
    () => ({ lang, setLang, toggle, t: translations[lang] }),
    [lang, setLang, toggle]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
