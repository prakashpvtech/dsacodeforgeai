import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { AuthProvider } from "@/features/auth/AuthProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CodeForge AI — Master DSA with AI-Powered Mentorship",
    template: "%s | CodeForge AI",
  },
  description:
    "Free AI-powered platform to learn Data Structures & Algorithms. Progressive hints, visual algorithm playground, personalized roadmaps, and coding battles. Think like a developer.",
  keywords: [
    "DSA",
    "Data Structures",
    "Algorithms",
    "Coding Practice",
    "Interview Prep",
    "AI Mentor",
    "LeetCode Alternative",
    "Learn Programming",
  ],
  authors: [{ name: "CodeForge AI" }],
  openGraph: {
    title: "CodeForge AI — Master DSA with AI-Powered Mentorship",
    description:
      "Free AI-powered platform to learn Data Structures & Algorithms with progressive hints, visualizations, and personalized learning.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col antialiased">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
