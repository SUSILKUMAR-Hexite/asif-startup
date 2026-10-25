import type { Metadata, Viewport } from "next";
import { Caveat, Inter, Outfit } from "next/font/google";
import { siteConfig } from "@/config/site";
import { IconGradientDefs } from "@/components/ui/Icon";
import { MotionProvider } from "@/components/ui/motion";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { JsonLd, organizationSchema, websiteSchema } from "@/lib/seo";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap", weight: ["500", "600", "700", "800"] });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat", display: "swap", weight: ["500"], preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.shortName} — ${siteConfig.name} | Startup Incubator in Kumbakonam`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.shortName,
  keywords: [
    "startup incubator Kumbakonam",
    "innovation foundation Thanjavur",
    "student startups Tamil Nadu",
    "ASIF",
    "Annai Group of Institutions",
  ],
  authors: [{ name: siteConfig.name }],
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0B1B3F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${inter.variable} ${outfit.variable} ${caveat.variable} antialiased`}>
      <body className="flex min-h-screen flex-col overflow-x-clip">
        <IconGradientDefs />
        <MotionProvider>
          <SiteHeader />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
        <JsonLd data={organizationSchema()} />
        <JsonLd data={websiteSchema()} />
      </body>
    </html>
  );
}
