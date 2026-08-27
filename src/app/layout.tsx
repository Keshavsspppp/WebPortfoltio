import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { JetBrains_Mono, Pixelify_Sans, Space_Grotesk, VT323 } from "next/font/google";
import "./globals.css";

import { ThemeProvider, themeBootScript } from "@/components/theme/ThemeProvider";
import SiteChrome from "@/components/layout/SiteChrome";
import Preloader from "@/components/layout/Preloader";
import { profile } from "@/data/site";

const pixelify = Pixelify_Sans({
  variable: "--font-pixelify",
  subsets: ["latin"],
  // 400 (FlowingMenu marquee), 600 (menu items), 700 (every headline); 500 was
  // unused. Tidiness only — Pixelify is a variable font, so every declared
  // weight resolves to the same woff2 files and costs no extra bytes.
  weight: ["400", "600", "700"],
  display: "swap",
});

const vt323 = VT323({
  variable: "--font-vt323",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const grotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
  display: "swap",
});

/**
 * OG and Twitter image URLs have to be absolute. Without a metadataBase they
 * resolved against http://localhost:3000, so every link shared to LinkedIn,
 * WhatsApp or Slack came through with no preview card.
 * Set NEXT_PUBLIC_SITE_URL once there is a custom domain; on Vercel the
 * production alias is picked up automatically.
 */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${profile.name} — ${profile.role}`,
  description: profile.intro,
  openGraph: {
    title: `${profile.name} — ${profile.role}`,
    description: profile.intro,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#08090c" },
    { media: "(prefers-color-scheme: light)", color: "#f2eee5" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${pixelify.variable} ${vt323.variable} ${jetbrains.variable} ${grotesk.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <Script
          id="theme-boot"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeBootScript }}
        />
      </head>
      <body className="min-h-screen" suppressHydrationWarning>
        <ThemeProvider>
          <a href="#work" className="skip-link">
            Skip to the work
          </a>
          {/* rendered server-side too, so the page never flashes before it */}
          <Preloader />
          <SiteChrome />
          <main id="main">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
