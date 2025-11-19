import type { Metadata } from "next";
import "./globals.css";
import { Nunito } from "next/font/google";
import type { ReactNode } from "react";

const nunito = Nunito({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Pelukan Hangat – Kisah Kucing",
  description:
    "Animasi sinematik seekor anak kucing yang berteduh dan dilindungi induknya di tengah hujan deras.",
  openGraph: {
    title: "Pelukan Hangat – Kisah Kucing",
    description:
      "Animasi sinematik seekor anak kucing yang berteduh dan dilindungi induknya di tengah hujan deras.",
    url: "https://agentic-bdf93897.vercel.app",
    siteName: "Pelukan Hangat",
    images: [
      {
        url: "https://agentic-bdf93897.vercel.app/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Induk kucing memeluk anaknya di tengah hujan"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Pelukan Hangat – Kisah Kucing",
    description:
      "Animasi sinematik seekor anak kucing yang berteduh dan dilindungi induknya di tengah hujan deras."
  }
};

export default function RootLayout({
  children
}: {
  children: ReactNode;
}) {
  return (
    <html lang="id" className={nunito.className}>
      <body>{children}</body>
    </html>
  );
}
