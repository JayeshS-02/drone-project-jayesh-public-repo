import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Drone Photo Show",
  description: "Watch a drone light show rendered from the original Python program."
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
