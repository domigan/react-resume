import type { Metadata } from "next";

const title = "Discius | Discover music on Audius";
const description = "Explore and listen to music from Audius with Discius.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/discius" },
  openGraph: { title, description, type: "website", url: "/discius", images: ["/opengraph-image"] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
