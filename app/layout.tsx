import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageSelector } from "@/components/language-selector";
import { LanguageProvider } from "@/contexts/language-context";
import { PageLoaded } from "@/components/page-loaded";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "DuduMusic",
  description:
    "Reproduza suas músicas favoritas do YouTube, Spotify, Deezer e SoundCloud diretamente no seu servidor Discord com alta qualidade",
  icons: {
    icon: "/logo2.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="bg-black">
      <body className={`${geist.variable} font-sans antialiased bg-black`}>
        <PageLoaded />
        <LanguageProvider>
          {children}
          <ThemeToggle />
          <LanguageSelector />
        </LanguageProvider>
      </body>
    </html>
  );
}
