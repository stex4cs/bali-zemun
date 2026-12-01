import type { Metadata, Viewport } from "next";
import { Gilda_Display, Jost } from "next/font/google";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RevealObserver } from "@/components/Reveal";
import { hasLocale, htmlLang, locales } from "@/lib/i18n";
import { PLACEHOLDER_MODE, site } from "@/lib/site";
import "../globals.css";

const display = Gilda_Display({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-display-face",
  display: "swap",
});

const sans = Jost({
  subsets: ["latin", "latin-ext"],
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
  const description =
    lang === "sr"
      ? "Bali Colosseum je wellness i spa hotel sa 4 zvezdice u Zemunu (Altina), Beograd: grejani unutrašnji bazen, sauna, đakuzi, 37 soba i apartmana, restoran i besplatan parking."
      : "Bali Colosseum is a 4-star wellness and spa hotel in Zemun (Altina), Belgrade: heated indoor pool, sauna, jacuzzi, 37 rooms and suites, restaurant and free parking.";
  return {
    metadataBase: new URL(site.url),
    title: {
      default: lang === "sr" ? `${site.name} — Wellness & Spa hotel u Zemunu` : `${site.name} — Wellness & Spa hotel in Belgrade`,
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
    <html lang={htmlLang[lang]} className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-dvh">
        <Header lang={lang} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
        <RevealObserver />
      </body>
    </html>
  );
}
