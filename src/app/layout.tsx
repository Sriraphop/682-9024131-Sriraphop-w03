import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Professional Portfolio",
  description: "Innovative Next.js portfolio showcasing biometric data, projects, and custom components.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} min-h-screen bg-neutral-950 text-white selection:bg-primary/30`}>
        <Navbar />
        <main className="pt-24 pb-12 px-6 max-w-7xl mx-auto">
          {children}
        </main>
        <footer className="border-t border-white/10 py-8 px-6 text-center text-sm text-neutral-500">
          <p>© 2026 Portfolio. Built with passion and Next.js.</p>
        </footer>
      </body>
    </html>
  );
}
