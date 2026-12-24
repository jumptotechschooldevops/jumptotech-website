import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AppStateProvider } from "@/contexts/AppStateContext";
import { SiteFrame } from "@/components/SiteFrame";
import { ChatBot } from "@/components/ChatBot";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "JumpToTech | DevOps & Cybersecurity",
  description:
    "Explore live DevOps and Cybersecurity programs, practice with JumpToTech Labs and access the student portal.",
  keywords: [
    "DevOps bootcamp",
    "Cybersecurity",
    "JumpToTech Labs",
    "DevOps school",
    "Kubernetes",
    "Docker",
    "Terraform",
    "AWS",
    "CI/CD",
    "Linux",
    "Chicago",
    "online bootcamp",
  ],
  openGraph: {
    title: "JumpToTech | DevOps & Cybersecurity",
    description:
      "Learn cloud engineering and cybersecurity in live online classes and practice with JumpToTech Labs.",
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
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen`}
      >
        <ThemeProvider>
          <LanguageProvider>
            <AppStateProvider>
              <SiteFrame>{children}</SiteFrame>
              <ChatBot />
            </AppStateProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
