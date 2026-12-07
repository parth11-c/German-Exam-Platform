import { ClerkProvider } from '@clerk/nextjs';
import type { Metadata } from 'next';
import './globals.css';
import { ClerkMarksBootSync } from '@/components/ClerkMarksBootSync';
import { SiteLanguageProvider } from '@/components/SiteLanguageContext';

export const metadata: Metadata = {
  title: 'DeutschPrüfung · Digitale Simulation für telc & Goethe',
  description:
    'Trainingsplattform für offizielle Deutschprüfungen (telc & Goethe) mit realistischer digitaler Prüfungsoberfläche.',
  other: {
    google: 'notranslate',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const publishableKey =
    process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ||
    process.env.CLERK_PUBLISHABLE_KEY;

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
        <ClerkProvider
          {...(publishableKey ? { publishableKey } : {})}
          signInFallbackRedirectUrl="/telc"
          signUpFallbackRedirectUrl="/telc"
        >
          <ClerkMarksBootSync />
          <SiteLanguageProvider>{children}</SiteLanguageProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}
