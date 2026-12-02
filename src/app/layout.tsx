import type { Metadata } from "next";
import "./globals.css";
import { SiteLanguageProvider } from "@/components/SiteLanguageContext";

export const metadata: Metadata = {
  title: "DeutschPrüfung · Digitale Simulation für telc & Goethe",
  description:
    "Trainingsplattform für offizielle Deutschprüfungen (telc & Goethe) mit realistischer digitaler Prüfungsoberfläche.",
  other: {
    google: "notranslate",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      translate="no"
      suppressHydrationWarning
      className="notranslate h-full"
    >
      <body
        suppressHydrationWarning
        className="notranslate min-h-full flex flex-col font-normal"
      >
        <SiteLanguageProvider>{children}</SiteLanguageProvider>
      </body>
    </html>
  );
}
