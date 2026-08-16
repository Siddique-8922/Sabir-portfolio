import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Sabir Life | Mo Sabir",
  description:
    "The Sabir Life by Mo Sabir — Mumbai-based fashion, lifestyle, grooming and UGC creator.",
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