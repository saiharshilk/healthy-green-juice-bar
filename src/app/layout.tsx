import type { Metadata, Viewport } from "next";
import { DM_Serif_Display, JetBrains_Mono, Work_Sans } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const display = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif",
  display: "swap",
});
const sans = Work_Sans({ subsets: ["latin"], variable: "--font-work-sans", display: "swap", preload: false });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap", preload: false });

const title = "Healthy Green Juice Bar | Fresh Juice, Smoothies & Açaí Bowls in FiDi";
const description =
  "Fresh juices, smoothies, protein shakes and açaí bowls blended to order at 30 John St in the Financial District, NYC. 4.8★ on Google. Grab it and go.";

export const metadata: Metadata = {
  // Origin only: Next adds basePath to static metadata files itself.
  metadataBase: new URL(new URL(site.url).origin),
  title,
  description,
  alternates: { canonical: site.url },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title,
    description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
  formatDetection: { telephone: true, address: true },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0f1a12",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
