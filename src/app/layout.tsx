import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Athrix | Engineering Intelligence",
  description: "Building intelligent systems for healthcare and beyond. Athrix is the unified intelligence layer for the future.",
  metadataBase: new URL("https://athrix.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${spaceGrotesk.variable} ${inter.variable} font-sans antialiased text-white bg-deep-black`}>
        {children}
      </body>
    </html>
  );
}
