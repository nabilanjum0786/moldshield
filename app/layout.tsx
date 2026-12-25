import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { siteConfig } from "@/lib/site-config";
import { Header } from "@/components/Header";
import { Footer, MobileCallBar } from "@/components/Footer";
import { ScrollEffects } from "@/components/ScrollEffects";
import { JsonLd, organizationSchema, localBusinessSchema } from "@/lib/schema";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `Mold Remediation in Dayton, OH | ${siteConfig.brandName}`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    "Mold remediation in Dayton, OH by certified local specialists: attic, crawl space, basement and black mold removal with published price ranges.",
  openGraph: {
    type: "website",
    siteName: siteConfig.brandName,
    title: `Mold Remediation in Dayton, OH | ${siteConfig.brandName}`,
    description:
      "Attic, crawl space, basement and black mold remediation in the Dayton, Ohio area by certified local specialists, with published price ranges.",
    url: siteConfig.siteUrl,
    images: [{ url: "/logo-512.png", width: 512, height: 512, alt: siteConfig.brandName }],
  },
  twitter: {
    card: "summary",
    title: `Mold Remediation in Dayton, OH | ${siteConfig.brandName}`,
    description:
      "Attic, crawl space, basement and black mold remediation in the Dayton, Ohio area by certified local specialists.",
    images: ["/logo-512.png"],
  },
  // Preview deployments stay noindexed until the purchased domain is attached.
  ...(siteConfig.noindexPreview ? { robots: { index: false, follow: false } } : {}),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body>
        <a className="skip" href="#main">
          Skip to main content
        </a>
        <JsonLd data={organizationSchema()} />
        <JsonLd data={localBusinessSchema()} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileCallBar />
        <ScrollEffects />
      </body>
    </html>
  );
}
