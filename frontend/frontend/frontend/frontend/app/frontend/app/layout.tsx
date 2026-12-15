
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EQUITY INTELLIGENCE X",
  description:
    "AI-powered Pakistan Stock Exchange investment intelligence platform."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
