import type { Dictionary } from "../types";
import { common } from "./common";
import { contact } from "./contact";
import { crowns } from "./crowns";
import { facings } from "./facings";
import { guards } from "./guards";
import { home } from "./home";
import { jobs } from "./jobs";
import { lab } from "./lab";
import { privacy } from "./privacy";
import { process } from "./process";
import { products } from "./products";
import { prostheses } from "./prostheses";

/** One file per page; together they form the dictionary for this language. */
export const en: Dictionary = {
  ...common,
  ...home,
  ...lab,
  ...crowns,
  ...prostheses,
  ...facings,
  ...guards,
  ...process,
  ...products,
  ...jobs,
  ...contact,
  ...privacy,
};
