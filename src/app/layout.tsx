import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const mono = JetBrains_Mono({
  variable: "--font-mono-face",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const title = "NVIDIA B300 Bare Metal GPU Capacity | NeoCloudz";
const description =
  "Dedicated NVIDIA B300 bare metal GPU capacity in U.S.-based AI data centers. Monthly and long-term rentals with root access and no shared tenancy.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "NVIDIA B300",
    "HGX B300",
    "Blackwell Ultra",
    "bare metal GPU",
    "GPU rental",
    "AI infrastructure",
    "NeoCloudz",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "NeoCloudz",
    title,
    description,
    url: "/",
    images: [
      {
        url: "/images/b300-banner.jpg",
        width: 1600,
        height: 900,
        alt: "NVIDIA B300 bare metal GPU capacity from NeoCloudz",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/b300-banner.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0f0a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
