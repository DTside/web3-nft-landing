import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import "./globals.css";

// Основной шрифт для текстов
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// Акцентный шрифт для заголовков (Cyberpunk стиль)
const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
});

export const metadata: Metadata = {
  title: "NFT Collection | Web3 Mint",
  description: "Exclusive NFT Collection Minting Page",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${orbitron.variable} antialiased bg-background text-white overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}