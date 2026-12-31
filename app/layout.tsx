
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Cognivara | AI & Digital Solutions Studio",
    template: "%s | Cognivara",
  },

  description:
    "Cognivara builds AI-powered business assistants, modern websites, and intelligent automation solutions for businesses worldwide.",

  applicationName: "Cognivara",

  verification: {
    google: "lZCcpH9cMJQHln0yBK7z1hRsfSpSm6mZNEurDN-F9kY",
  },

  keywords: [
    "Cognivara",
    "AI solutions",
    "AI business assistants",
    "AI automation",
    "business automation",
    "web development",
  ],

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    type: "website",
    siteName: "Cognivara",
    title: "Cognivara | Intelligent Systems. Exceptional Experiences.",
    description:
      "AI assistants, modern websites, and business automation solutions.",
    url: siteUrl,
  },

  twitter: {
    card: "summary_large_image",
    title: "Cognivara | AI & Digital Solutions Studio",
    description:
      "Intelligent AI assistants and business automation solutions.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080b14",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Cognivara",
      url: siteUrl,
      description:
        "AI-powered business assistants, modern websites, and business automation solutions.",
      email: "craftyHands247@gmail.com",
      sameAs: ["https://www.instagram.com/craftyhands247/"],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Cognivara",
      url: siteUrl,
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
