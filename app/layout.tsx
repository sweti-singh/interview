import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import ReduxProvider from "@/components/Providers";
import "@/styles/globals.scss";
import "./globals.css";
import Header from "@/components/Header";
import Courousal from "@/components/Courousal";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Interview | Next.js + Redux + SASS",
  description: "Next.js app with Redux Toolkit and SASS setup",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col py-5">
        {children}
      </body>
    </html>
  );
}
