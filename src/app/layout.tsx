import type { Metadata } from "next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const description = "Colin Baillie is a Greater Boston software engineer, founding engineer at MyAura, and music producer.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.colinbaillie.com"),
  title: "Colin Baillie | Software Engineer & Creative",
  description,
  authors: [{ name: "Colin Baillie" }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Colin Baillie | Software Engineer & Creative",
    description,
    type: "website",
    url: "/",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
