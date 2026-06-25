import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LenisProvider } from "@/components/LenisProvider";
import { Cursor } from "@/components/Cursor";

export const metadata: Metadata = {
  title: "Kunj Gupta",
  description: "Full-Stack Developer building real-time web applications.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${GeistSans.variable} ${GeistMono.variable}`}>
        <ThemeProvider>
          <LenisProvider>
            <Cursor />
            {children}
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}