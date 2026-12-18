import { Onest } from "next/font/google";

/** One family, variable weight axis; 400, 500 and 600 are the weights in use. */
export const onest = Onest({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-onest",
  fallback: ["Arial", "Helvetica Neue", "Helvetica", "sans-serif"],
});
