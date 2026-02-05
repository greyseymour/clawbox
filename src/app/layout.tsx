import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CLAWBOX — Custom OpenClawd Desktop",
  description:
    "A hand-crafted AI desktop unit based on Mac mini, painted and decorated, running OpenClawd out of the box. Reserve yours today.",
  openGraph: {
    title: "CLAWBOX — Custom OpenClawd Desktop",
    description:
      "A hand-crafted AI desktop unit. Three tiers. Infinite possibilities.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
