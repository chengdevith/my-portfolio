import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cheng Devith | DevOps Engineer",
  description:
    "Portfolio of Cheng Devith, a DevOps engineer and IT student building CI/CD pipelines, containerized applications, and full-stack systems.",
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
