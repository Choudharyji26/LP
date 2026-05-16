import { Cormorant_Garamond, Syne, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-mono",
});

export const metadata = {
  title: "Pathfinder | Stop applying. Start getting hired.",
  description: "Pathfinder is your autonomous career agent. It reads jobs, tailors your resume, and submits applications across every major ATS while you focus on what actually matters.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${cormorantGaramond.variable} ${syne.variable} ${ibmPlexMono.variable} font-sans bg-ink text-cream antialiased selection:bg-amber selection:text-ink min-h-screen flex flex-col`}
      >
        {children}
      </body>
    </html>
  );
}
