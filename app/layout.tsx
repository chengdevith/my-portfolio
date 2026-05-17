import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const description =
  "Portfolio of Cheng Devith, a DevOps engineer and IT student building CI/CD pipelines, containerized applications, and full-stack systems.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Cheng Devith | DevOps Engineer",
  description,
  openGraph: {
    title: "Cheng Devith | DevOps Engineer",
    description,
    url: siteUrl,
    siteName: "Cheng Devith Portfolio",
    images: [
      {
        url: "/profile.jpg",
        width: 827,
        height: 1063,
        alt: "Cheng Devith",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cheng Devith | DevOps Engineer",
    description,
    images: ["/profile.jpg"],
  },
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
