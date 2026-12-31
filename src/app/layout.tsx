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
  title: "Colin Baillie | Software Engineer & Creative",
  description: "The portfolio of Colin Baillie, a Boston-based software engineer and creative.",
  authors: [{ name: "Colin Baillie" }],
  openGraph: {
    title: "Colin Baillie | Software Engineer & Creative",
    description: "The portfolio of Colin Baillie, a Boston-based software engineer and creative.",
    type: "website",
    url: "https://www.colinbaillie.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
