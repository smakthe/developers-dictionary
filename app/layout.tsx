import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import Image from "next/image";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Developer's Dictionary",
  description: "The definitive guide to software development terminology.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${jetBrainsMono.variable} font-sans`}
      >
        {/* Global Neo-Brutalist Navigation Bar */}
        <nav className="w-full border-b-3 border-black bg-white px-6 py-4 flex justify-between items-center sticky top-0 z-50">
          <Link
            href="/"
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <Image src="/favicon.ico" alt="Logo" className="w-7 h-7" />
            <span
              className="font-bold text-xl tracking-tight"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              DEVELOPER&apos;S DICTIONARY
            </span>
          </Link>

          <div className="hidden md:flex gap-4">
            <Link
              href="/"
              className="font-bold border-2 border-black bg-white px-3 py-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[1px] hover:translate-x-[1px] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:bg-neo-yellow transition-all"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="font-bold border-2 border-black bg-white px-3 py-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[1px] hover:translate-x-[1px] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:bg-blue-300 transition-all"
            >
              About
            </Link>
            <a
              href="https://github.com/smakthe/developers-dictionary"
              target="_blank"
              rel="noreferrer"
              className="font-bold border-2 border-black bg-white px-3 py-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[1px] hover:translate-x-[1px] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:bg-green-200 transition-all"
            >
              GitHub
            </a>
          </div>
        </nav>

        {/* The main content of your pages */}
        {children}
      </body>
    </html>
  );
}
