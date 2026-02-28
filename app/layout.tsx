import type { Metadata } from "next";
import { Space_Grotesk, Playfair_Display, Inter } from "next/font/google";
import { ViewTransitions } from "next-view-transitions";
import { GeometricBackground } from "@/components/GeometricBackground";
import { PageTransition } from "@/components/PageTransition";
import "./globals.css";

// Primary font - Modern and clean for body text
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Secondary font - Tech-focused alternative
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

// Luxury serif font - For headings and premium feel
const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Harsh Nitesh Dodiya | Full Stack Developer",
  description: "Full Stack Developer with expertise in React.js, Next.js, Node.js, and cloud technologies. Building scalable, performant web applications.",
  keywords: ["Full Stack Developer", "React", "Next.js", "Node.js", "TypeScript", "MongoDB", "Portfolio"],
  authors: [{ name: "Harsh Nitesh Dodiya" }],
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
  },
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0d1117" },
  ],
  openGraph: {
    title: "Harsh Nitesh Dodiya | Full Stack Developer",
    description: "Full Stack Developer with expertise in React.js, Next.js, Node.js, and cloud technologies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${playfairDisplay.variable} font-sans antialiased`}>
        <GeometricBackground />
        <ViewTransitions>
          <PageTransition>
            {children}
          </PageTransition>
        </ViewTransitions>
      </body>
    </html>
  );
}
