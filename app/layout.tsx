
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Resume Screener | Resumizer",
  description: "AI-powered recruitment and resume screening platform",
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
