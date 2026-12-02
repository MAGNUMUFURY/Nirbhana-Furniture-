
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nirbhana Furniture",
  description: "Furniture crafted with quality and purpose.",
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


