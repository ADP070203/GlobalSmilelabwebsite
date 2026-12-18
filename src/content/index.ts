import type { Locale } from "@/lib/site";
import { en } from "./en";
import { nl } from "./nl";
import type { Dictionary } from "./types";

export type { Dictionary } from "./types";

const dictionaries: Record<Locale, Dictionary> = { nl, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
