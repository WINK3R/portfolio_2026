import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Geist } from "next/font/google";
import { Footer } from "@/components/footer";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const saansTrial = localFont({
  src: "../public/fonts/saans-font-family/SaansCollectionVF-TRIAL.ttf",
  variable: "--font-saans-trial",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lucas Delanier | Portfolio",
  description: "Portfolio de Lucas Delanier, étudiant en ingénierie du logiciel : présentation, compétences, réalisations et parcours.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={cn("h-full", "antialiased", saansTrial.variable, "font-sans", geist.variable)}
    >
      <body className="min-h-full bg-white font-sans text-black">
        {children}
        <Footer />
      </body>
    </html>
  );
}
