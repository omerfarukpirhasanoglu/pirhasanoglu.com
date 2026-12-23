import type { Metadata, Viewport } from "next";
import "./fonts/fonts.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ömer Faruk Pirhasanoğlu & Proje Vitrini",
  description: "Deep Learning, Agentic AI, Local LLM alanlarında uçtan uca yapay zeka teknolojileri.",
  metadataBase: new URL('https://pirhasanoglu.com'),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body className="relative">
        {children}
      </body>
    </html>
  );
}
