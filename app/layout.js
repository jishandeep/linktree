import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

export const metadata = {
  title: "Linktree – The only link in bio trusted by 70M+ people",
  description: "Join 70M+ people using Linktree for their link in bio. One link to help you share everything you create, curate and sell from your social media profiles.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className={`${geistSans.variable} antialiased`} style={{ fontFamily: "'Inter', sans-serif" }}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
