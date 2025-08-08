import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/providers/auth.provider";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "VisionScreen Pro - Digital Eye Screening & Pre-Diagnostic Tool",
  description:
    "Professional vision screening tests from home. Perform comprehensive eye tests including visual acuity, contrast sensitivity, color blindness, and more.",
  keywords: [
    "vision screening",
    "eye test",
    "visual acuity",
    "color blindness test",
    "eye health",
  ],
  authors: [{ name: "VisionScreen Pro" }],
  openGraph: {
    title: "VisionScreen Pro - Digital Eye Screening",
    description: "Professional vision screening tests from home",
    url: "https://visionscreenpro.com",
    siteName: "VisionScreen Pro",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <AuthProvider>
          {children}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
