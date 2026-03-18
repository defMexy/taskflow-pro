import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: {
    default: "TaskFlow Pro — AI-Powered Productivity",
    template: "%s | TaskFlow Pro",
  },
  description: "The modern AI-powered task management platform that helps teams and individuals achieve more. Organize tasks, track progress, and collaborate in real-time.",
  keywords: ["task management", "productivity", "AI", "collaboration", "todo"],
  authors: [{ name: "TaskFlow Pro" }],
  creator: "TaskFlow Pro",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "TaskFlow Pro — AI-Powered Productivity",
    description: "The modern AI-powered task management platform",
    siteName: "TaskFlow Pro",
  },
  twitter: {
    card: "summary_large_image",
    title: "TaskFlow Pro",
    description: "AI-powered productivity platform",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="font-sans">
        <Providers>
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
