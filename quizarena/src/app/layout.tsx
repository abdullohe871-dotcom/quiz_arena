import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getServerLocale } from "@/lib/i18n/server";
import { I18nProvider } from "@/lib/i18n/client";
import { ThemeProvider } from "@/components/theme/theme-provider";
// @ts-ignore - Next.js handles global CSS side-effect imports.
import "./globals.css";

export const metadata: Metadata = {
  title: `${siteConfig.name} — Multilingual Educational Quiz Platform`,
  description:
    "Interactive quizzes, 6,000+ English vocabulary flashcards, grammar tests, idioms, mathematics, and live competitions for teachers and students.",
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