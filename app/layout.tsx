import type { Metadata } from "next";
import { Cormorant_Garamond, Great_Vibes, Poppins } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Untuk Ibu Titik Mardiyati | Surat Spesial Hari Ibu",
  description:
    "Sebuah surat digital interaktif penuh cinta untuk Ibu Titik Mardiyati. Buka amplopnya, baca pesannya, dan jelajahi kenangan indah bersama Ibu.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${cormorant.variable} ${greatVibes.variable} ${poppins.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full font-sans antialiased">{children}</body>
    </html>
  );
}
