import type React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Chandana S - AI/ML Engineer",
  description: "Professional portfolio showcasing AI, NLP, and Generative AI expertise",
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark"> {/* Forces dark mode */}
      <body className="font-sans antialiased min-h-screen bg-gradient-to-b from-black via-gray-900 to-gray-950 text-gray-100">
        {children}
      </body>
    </html>
  )
}

