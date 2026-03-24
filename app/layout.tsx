import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sailyour — AI Interview Preparation Platform",
  description:
    "A detailed case study of Sailyour, an AI-powered interview preparation and student assessment platform built for modern educational institutions.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
