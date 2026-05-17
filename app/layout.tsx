import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "zure — WASDからの脱却。次世代のキャラコンをその手に。",
  description:
    "アナログスティックと大西配列を融合させた、完全オープンソースのゲーミングキーボード『zure』。",
  openGraph: {
    title: "zure — Next-gen gaming keyboard",
    description:
      "アナログスティックと大西配列を融合させた、完全オープンソースのゲーミングキーボード『zure』。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
