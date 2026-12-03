import { useCallback, useSyncExternalStore } from "react";
import id from "./id";
import en from "./en";

const dictionaries = { id, en };
export const LANGS = ["id", "en"];
const KEY = "hotel-lang";
const listeners = new Set();

const read = () => (document.documentElement.lang === "en" ? "en" : "id");
const subscribe = (cb) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

export function setLang(lang) {
  document.documentElement.lang = lang;
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    // Storage blocked: the choice lasts for this visit only.
  }
  listeners.forEach((l) => l());
}

const lookup = (dict, key) => key.split(".").reduce((node, part) => node?.[part], dict);

/**
 * Translate `key` ("home.hero.sub"). Strings may contain {placeholders};
 * entries can also be functions for plurals and sentences built from data.
 */
export function translate(lang, key, vars) {
  const value = lookup(dictionaries[lang], key) ?? lookup(dictionaries.id, key);
  if (value === undefined) return key;
  if (typeof value === "function") return value(vars ?? {});
  if (typeof value !== "string" || !vars) return value;
  return value.replace(/\{(\w+)\}/g, (m, name) => (name in vars ? vars[name] : m));
}

/** Facility names are stored in English in the data; this shows them in the current language. */
export function featureLabel(lang, name) {
  return dictionaries[lang].features?.[name] ?? name;
}

/** Indonesian by default; English when chosen. */
export function useI18n() {
  const lang = useSyncExternalStore(subscribe, read, () => "id");
  const t = useCallback((key, vars) => translate(lang, key, vars), [lang]);
  const feature = useCallback((name) => featureLabel(lang, name), [lang]);
  return { lang, t, feature, setLang, locale: lang === "en" ? "en-GB" : "id-ID" };
}

/** Re-apply the visitor's saved language before the first render. */
export function restoreLang() {
  try {
    const saved = localStorage.getItem(KEY);
    if (LANGS.includes(saved)) document.documentElement.lang = saved;
  } catch {
    // Storage blocked: keep the template default.
  }
}
