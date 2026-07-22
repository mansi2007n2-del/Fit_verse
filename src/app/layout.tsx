import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import LayoutWrapper from "@/components/LayoutWrapper";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

export const metadata: Metadata = {
  title: "FitVerse — Premium AI-Powered Fitness Platform",
  description: "Track workouts, log calories, plan meals with AI recommendations, engage in challenges, and chat with your AI fitness coach in a sleek premium glassmorphic interface.",
  keywords: ["Fitness App", "AI Coach", "Workout Planner", "Calorie Tracker", "Macro Calculator", "FitVerse"],
  authors: [{ name: "FitVerse Team" }]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased dark`}>
      <body className="min-h-full bg-slate-950 text-slate-100 flex flex-col font-sans">
        <AppProvider>
          <LayoutWrapper>
            {children}
          </LayoutWrapper>
        </AppProvider>
      </body>
    </html>
  );
}
