import type { Metadata } from "next";
import { Inter, Space_Grotesk, Playfair_Display } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://mohammadmahamid.com"),
  title: {
    default: "Mohammad Mahamid — Brand Identity Designer",
    template: "%s — Mohammad Mahamid",
  },
  description:
    "Mohammad Mahamid is a Graphic Designer and Brand Identity Designer specializing in visual identities, packaging, print design, and social media.",
  keywords: [
    "Brand Identity Designer",
    "Graphic Designer",
    "Logo Design",
    "Packaging Design",
    "Mohammad Mahamid",
  ],
  openGraph: {
    title: "Mohammad Mahamid — Brand Identity Designer",
    description:
      "Brand identity, packaging, and print — design that works on a shelf, in a feed, or in someone's hand.",
    type: "website",
    images: [{ url: "/portrait.jpg", width: 1200, height: 1200, alt: "Mohammad Mahamid" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
