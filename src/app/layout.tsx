import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Patriots Now | New England Football News",
  description:
    "Breaking New England Patriots news, roster updates, trade rumors, analysis, and everything football.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
