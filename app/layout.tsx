import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "CraftMyCV — Intelligent Resume Builder",
    template: "%s | CraftMyCV",
  },
  description:
    "Generate polished resumes with modern themes, auto-layout, and live preview. Create your CV faster and better with CraftMyCV.",
  openGraph: {
    title: "CraftMyCV — Intelligent Resume Builder",
    description:
      "Create polished, professional resumes using modern themes and real-time preview. Download perfect PDFs instantly.",
    url: "",
    siteName: "CraftMyCV",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "CraftMyCV — Resume Builder Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CraftMyCV — Intelligent Resume Builder",
    description:
      "Design your resume with modern themes, real-time preview, and perfect PDF export.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            className: "bg-slate-800 text-white border border-slate-700 shadow-lg",
          }}
        />
      </body>
    </html>
  );
}
