import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { ViewTransitions } from "next-view-transitions";
import { PageTransition } from "@/components/PageTransition";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navigation } from "@/components/Navigation";
import "./globals.css";

// Primary font - Clean modern sans-serif for body text
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: true,
  weight: ["400", "500", "600", "700"],
});

// Secondary font - Bold geometric font for headings
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: true,
  weight: ["400", "500", "600", "700"],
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
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        <ThemeProvider defaultTheme="system" storageKey="portfolio-theme">
          <ViewTransitions>
            <PageTransition>
              <Navigation />
              <div className="mt-28 sm:mt-32 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
                {children}
              </div>
            </PageTransition>
          </ViewTransitions>
        </ThemeProvider>
      </body>
    </html>
  );
}
