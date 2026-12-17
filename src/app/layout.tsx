import type { Metadata } from "next";
import { Alegreya, Cormorant_Garamond } from "next/font/google";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { CherryBlossomAtmosphere } from "@/components/CherryBlossomAtmosphere";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import "./globals.css";

const alegreya = Alegreya({
  variable: "--font-alegreya",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "Marina Nozhka Beauty Studio",
    template: "%s | Marina Nozhka",
  },
  description:
    "Professional permanent makeup and beauty services in Stockholm. Lips, brows, lamination, and training.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${alegreya.variable} ${cormorant.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col overflow-x-hidden">
        <CherryBlossomAtmosphere />
        <LanguageProvider>
          <Navigation />
          <main className="relative z-10 min-w-0 flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
