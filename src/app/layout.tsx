import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeSync } from "@/components/theme-sync";
import { I18nProvider } from "@/lib/i18n";
import Footer from "@/components/footer";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fff1f2" },
    { media: "(prefers-color-scheme: dark)", color: "#2c0a14" },
  ],
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "File Shuttle",
  applicationCategory: "WebApplication",
  operatingSystem: "Web",
  description: "Fast, secure, self-destruct file transfer service.",
  url: "https://file.shuttlelab.org",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export const metadata: Metadata = {
  metadataBase: new URL("https://file.shuttlelab.org"),
  title: "File Shuttle — Fast, Secure, Self-Destructing File Transfer",
  description:
    "Send large files with a pickup code — no account, no permanent storage. Files self-destruct automatically after 24 hours. Free and browser-based.",
  alternates: {
    canonical: "/",
  },
  // verification: {
  //   google: "<paste-google-search-console-verification-code-here>",
  // },
  openGraph: {
    title: "File Shuttle — Fast, Secure, Self-Destructing File Transfer",
    description:
      "Send large files with a pickup code — no account, no permanent storage. Files self-destruct after 24 hours.",
    siteName: "File Shuttle",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    card: "summary_large_image",
    title: "File Shuttle — Fast, Secure, Self-Destructing File Transfer",
    description:
      "Send large files with a pickup code — no account, no permanent storage. Files self-destruct after 24 hours.",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <ThemeSync />
        <I18nProvider>
          <div className="flex-1 flex flex-col">{children}</div>
          <Footer />
        </I18nProvider>
      </body>
    </html>
  );
}
