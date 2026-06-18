import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading"
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body"
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono"
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#05070d" },
    { media: "(prefers-color-scheme: light)", color: "#f1f5f9" }
  ]
};

export const metadata: Metadata = {
  title: "Tarun Akkatangerhal | AI Systems Portal",
  description:
    "A dark, immersive AI systems portal for Tarun Akkatangerhal, focused on machine learning, computer vision, backend systems, and memorable software experiences.",
  openGraph: {
    title: "Tarun Akkatangerhal | AI Systems Portal",
    description:
      "AI engineering student focused on machine learning, computer vision, backend systems, and full-stack delivery. Samsung PRISM intern.",
    type: "website",
    locale: "en_US",
    siteName: "Tarun AI Portal"
  },
  twitter: {
    card: "summary_large_image",
    title: "Tarun Akkatangerhal | AI Systems Portal",
    description:
      "AI engineering student focused on machine learning, computer vision, backend systems, and full-stack delivery."
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html data-theme="dark" lang="en" suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} bg-void text-text antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
