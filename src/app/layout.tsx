import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import type { ReactNode } from "react";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const themeBootstrapScript = `
  (() => {
    let theme;
    try {
      const stored = localStorage.getItem('theme');
      if (stored === 'light' || stored === 'dark') theme = stored;
    } catch {}
    if (!theme) theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
  })();
`;

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f9faf8" },
    { media: "(prefers-color-scheme: dark)", color: "#101311" },
  ],
};

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: "Miguel Moraes — Software Engineering, Cybersecurity & AI Security",
  description: "Software Engineer working in AI Security, with experience in Android systems security and research across cybersecurity and language models.",
  applicationName: "Miguel Moraes",
  authors: [{ name: "Miguel Oliveira Moraes de Souza" }],
  creator: "Miguel Oliveira Moraes de Souza",
  openGraph: {
    title: "Miguel Moraes — Software Engineering, Cybersecurity & AI Security",
    description: "Software Engineer working in AI Security, with experience in Android systems security and cybersecurity research.",
    url: "/",
    type: "website",
    locale: "en_US",
    siteName: "Miguel Moraes",
    images: [{ url: "/og-image.png", width: 1734, height: 907, alt: "Miguel Moraes — Software Engineer and AI Security Researcher" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Miguel Moraes — Software Engineering, Cybersecurity & AI Security",
    description: "Software Engineer working in AI Security, with experience in Android systems security and cybersecurity research.",
    images: ["/og-image.png"],
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrapScript }} />
      </head>
      <body className={`${geist.variable} antialiased`}>{children}</body>
    </html>
  );
}
