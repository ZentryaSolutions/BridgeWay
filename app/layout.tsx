import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";
import PageBackdrop from "@/components/PageBackdrop";
import { SITE_URL } from "@/lib/constants";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "BridgeWay — German Language Institute | Attock, Pakistan",
  description:
    "Learn German from A1 to B2 with BridgeWay in Attock, Pakistan. In-person classes, live online sessions, and exam prep for Goethe, TELC, and TestDaF.",
  keywords:
    "learn German Pakistan, German language Attock, Goethe exam prep Pakistan, German classes online Pakistan, BridgeWay",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "BridgeWay — German Language Institute",
    description:
      "Your bridge to mastering Deutsch. Courses from A1 to B2 in Attock and online.",
    type: "website",
    url: SITE_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${outfit.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased text-[var(--white)]" suppressHydrationWarning>
        <PageBackdrop />
        <div className="relative z-[1] min-h-screen">{children}</div>
      </body>
    </html>
  );
}
