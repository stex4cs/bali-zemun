import type { Metadata, Viewport } from "next";
import { Gilda_Display, Jost, Prata } from "next/font/google";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RevealObserver } from "@/components/Reveal";
import { hasLocale, htmlLang, locales } from "@/lib/i18n";
import { PLACEHOLDER_MODE, site } from "@/lib/site";
import { meta } from "@/content/copy";
import "../globals.css";

const display = Gilda_Display({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-display-face",
  display: "swap",
});

// Gilda has no Cyrillic; Prata (a close match) covers Russian headings.
const displayCyrillic = Prata({
  subsets: ["cyrillic"],
  weight: "400",
  variable: "--font-display-cyrillic",
  display: "swap",
});

const sans = Jost({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const description = meta.siteDescription[lang];
  return {
    metadataBase: new URL(site.url),
    title: {
      default: `${site.name} — ${meta.siteTitle[lang]}`,
      template: `%s | ${site.name}`,
    },
    description,
    applicationName: site.name,
    robots: PLACEHOLDER_MODE ? { index: false, follow: false } : undefined,
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#1e2c28",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html lang={htmlLang[lang]} className={`${display.variable} ${displayCyrillic.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-dvh">
        <Header lang={lang} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
        {/* room for the sticky booking bar on phones */}
        <div aria-hidden className="h-[calc(3.6rem+env(safe-area-inset-bottom))] bg-forest md:hidden" />
        <RevealObserver />
      </body>
    </html>
  );
}
