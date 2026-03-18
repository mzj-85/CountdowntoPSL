import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import PSLCountdownBanner from "@/components/PSLCountdownBanner";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "myco.io — Stream Sports Live",
  description: "Watch PSL 2026 and more on myco.io",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-dark-default text-white min-h-screen`}
      >
        <PSLCountdownBanner />
        {children}
      </body>
    </html>
  );
}
