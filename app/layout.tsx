
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GitPulse - GitHub Profile Visualizer",
  description: "Generate beautiful stats, streaks, and trophies for your GitHub profile README.",
  openGraph: {
    title: "GitPulse - GitHub Profile Visualizer",
    description: "Generate beautiful stats, streaks, and trophies for your GitHub profile README.",
    url: "https://gitpulse.vercel.app",
    siteName: "GitPulse",
    images: [
      {
        url: "/Logo.png",
        width: 1200,
        height: 630,
        alt: "GitPulse Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GitPulse - GitHub Profile Visualizer",
    description: "Generate beautiful stats, streaks, and trophies for your GitHub profile README.",
    images: ["/Logo.png"],
  },
  icons: {
    icon: "/Logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0a0a]`}
      >
        {children}
      </body>
    </html>
  );
}
