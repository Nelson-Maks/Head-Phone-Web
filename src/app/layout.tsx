import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maks X — Hear Beyond the Ordinary",
  description:
    "Maks X premium headphones. Engineered for the discerning listener. Experience sound as it was meant to be heard.",
  keywords: "headphones, premium audio, Maks X, noise cancelling, hi-fi",
  openGraph: {
    title: "Maks X — Hear Beyond the Ordinary",
    description: "Experience sound as it was meant to be heard.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

