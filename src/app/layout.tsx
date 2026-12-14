import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import RorNavbar from "@/components/RorNavbar/RorNavbar";
import RorFooter from "@/components/RorFooter/RorFooter";
import { LanguageProvider } from "@/i18n/LanguageContext";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Ramiro Ocampo | Full-Stack Developer",
  description: "Portafolio de Ramiro Ocampo — Full-Stack Developer especializado en React, Next.js, Node.js, Java/Spring Boot y arquitecturas cloud.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans bg-bg-base text-zinc-50 antialiased`}>
        <LanguageProvider>
          <RorNavbar />
          <div style={{minHeight:'85vh'}}>
          {children}
          </div>
          <RorFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}
