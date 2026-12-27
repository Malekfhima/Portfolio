import { ar } from "./ar";
import type { Locale } from "./config";
import { en, type Dictionary } from "./en";
import { fr } from "./fr";

const dictionaries: Record<Locale, Dictionary> = { en, fr, ar };
export const getDictionary = (lang: Locale) => dictionaries[lang];
export type { Dictionary, Locale };
