import type { Metadata } from "next";
import { Outfit, Playpen_Sans, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const mainFont = Outfit({
  variable: "--font-main",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const comicFont = Playpen_Sans({
  variable: "--font-comic",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Pesquisa de Satisfação de Cigano & Cia",
  description:
    "Pesquisa oficial e anônima de satisfação das transas de Cigano e seus companheiros. Deixe seu feedback sincero (ou mentiroso)!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={cn(
        "h-full",
        "antialiased",
        mainFont.variable,
        comicFont.variable,
        "font-sans",
        geist.variable,
      )}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-zinc-950 text-zinc-100 selection:bg-rose-500 selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
