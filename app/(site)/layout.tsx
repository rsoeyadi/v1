import React from "react";
import Head from "next/head";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import { Provider } from "../components/Provider";
import "./globals.css";

const siteName = "Ryan Soeyadi | Software Engineer";
const siteDescription = "Ryan Soeyadi's Portfolio Site";
const siteURL = "https://ryansoeyadi.com";

export const metadata: Metadata = {
  title: siteName,
  description: siteDescription,
  generator: "Next.js",
  applicationName: siteName,
  referrer: "origin-when-cross-origin",
  keywords: [
    "Ryan Soeyadi",
    "Soeyadi",
    "Next.js",
    "React",
    "JavaScript",
    "Software Engineer",
    "Pianist",
    "Juilliard Graduate",
    "Web Development",
    "Frontend Development",
    "UI/UX",
    "Musician",
    "Classical Music",
    "Programming",
    "Coding",
  ],
  colorScheme: "light",
  creator: "Ryan Soeyadi",
  publisher: "Ryan Soeyadi",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    url: siteURL,
    title: siteName,
    description: siteDescription,
    siteName,
    images: [
      {
        url: `${siteURL}/images/social.jpg`,
      },
    ],
  },
  robots: {
    index: false,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: false,
      noimageindex: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// Keep the complete Inter character set available for multilingual CMS content.
const inter = Inter({ preload: false, variable: "--inter-complete" });
const interCommon = localFont({
  src: "./fonts/inter-common.woff2",
  weight: "100 900",
  variable: "--inter-common",
  adjustFontFallback: false,
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <Head>
        <link rel="shortcut icon" href="/images/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/images/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/images/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/images/favicon-16x16.png"
        />
      </Head>
      <body
        className={`${interCommon.variable} ${inter.variable} mx-auto min-h-screen max-w-screen-xl px-6 md:px-12 lg:px-24 py-12 md:py-20 lg:py-0 dark:text-slate-300`}
      >
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
