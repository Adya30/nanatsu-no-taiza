import type { Metadata } from "next";
import { Outfit, Playfair_Display_SC } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const playfairSC = Playfair_Display_SC({
  variable: "--font-playfair-sc",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

export const metadata: Metadata = {
  title: "The Seven Deadly Sins | Nanatsu no Taizai",
  description: "Official portal of Nanatsu no Taizai - The Seven Deadly Sins",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${playfairSC.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FDF0DE] text-zinc-900 selection:bg-[#780000] selection:text-white">
        {children}
      </body>
    </html>
  );
}
