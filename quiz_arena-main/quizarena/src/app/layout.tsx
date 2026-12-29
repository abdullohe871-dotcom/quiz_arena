import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getServerLocale } from "@/lib/i18n/server";
import { I18nProvider } from "@/lib/i18n/client";
import { ThemeProvider } from "@/components/theme/theme-provider";
// @ts-ignore - Next.js handles global CSS side-effect imports.
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Onlayn testlar va 1v1 Arena platformasi`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "QuizArena — matematika, ingliz tili, fizika, biologiya va tarix fanlaridan interaktiv testlar, 6000+ lug'at kartochkalari va jonli 1v1 musobaqalar platformasi.",
  keywords: [
    "QuizArena",
    "onlayn testlar",
    "tarix testlari",
    "matematika testlari",
    "fizika testlari",
    "biologiya testlari",
    "ingliz tili testlari",
    "quiz platform uzbek",
  ],
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "ZXqxxrirOr3GE6vuXh6PXZltGjffq_X5lmmdGS_gtAc",
  },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Onlayn testlar va Arena`,
    description:
      "5 ta fandan minglab testlar va do'stlar bilan jonli bellashuvlar.",
    url: siteConfig.url,
    locale: "uz_UZ",
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

const themeInitScript = `
(function() {
  try {
    var t = localStorage.getItem('quizarena_theme') || localStorage.getItem('quizflow_theme');
    if (t === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getServerLocale();

  return (
    <html lang={locale} className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans">
        <ThemeProvider>
          <I18nProvider initialLocale={locale}>{children}</I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}