import type { Metadata } from "next";
import { Geist, Geist_Mono, Lora } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "Kane Li",
    template: "%s | Kane Li",
  },
  description:
    "Kane Li — Data Science and AI leader, researcher, educator and writer.",
  metadataBase: new URL("https://kaneli.net"),
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: "https://kaneli.net",
    siteName: "Kane Li",
    title: "Kane Li",
    description:
      "Kane Li — Data Science and AI leader, researcher, educator and writer.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kane Li",
    description:
      "Kane Li — Data Science and AI leader, researcher, educator and writer.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-AU"
      className={`${geistSans.variable} ${geistMono.variable} ${lora.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
