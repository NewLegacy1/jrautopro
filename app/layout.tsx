import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "JR Autopro | Engineering Trust — Hamilton's Highest-Rated Mechanical Lab",
  description:
    "Jagdish & Ahmed: Master Technicians. Honest pricing. Zero upselling. Hamilton's highest-rated mechanical lab.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased bg-void text-neutral-200 min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
