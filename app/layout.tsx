import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
import { ViewTransitions } from "next-view-transitions";
import { PageTransition } from "@/components/PageTransition";
import "./globals.css";

// Primary font - Premium modern sans-serif for body text
const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: true,
});

// Secondary font - Geometric tech font for headings
const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: true,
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
      <body className={`${plusJakartaSans.variable} ${outfit.variable} font-sans antialiased`}>
        <ViewTransitions>
          <PageTransition>
            {children}
          </PageTransition>
        </ViewTransitions>
      </body>
    </html>
  );
}
