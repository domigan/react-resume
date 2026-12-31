import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Discius | Discover music on Audius",
  description: "Explore and listen to music from Audius with Discius.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
