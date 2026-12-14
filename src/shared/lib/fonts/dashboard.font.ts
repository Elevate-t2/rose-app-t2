import { Inter } from "next/font/google";

import { cn } from "@/shared/lib/utils/tailwindcn.utils";

// The dashboard in Figma uses Inter. It has no Arabic letters, so Arabic keeps the app font.
// Applied once on the dashboard layout so every dashboard page gets it.
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

export const dashboardFontClassName = cn(inter.variable, "ltr:font-(family-name:--font-inter)");
