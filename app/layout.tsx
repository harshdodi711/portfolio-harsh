import type { Metadata } from "next";
import { Space_Grotesk, Manrope, Caveat, Fraunces } from "next/font/google";
import { ViewTransitions } from "next-view-transitions";
import { PageTransition } from "@/components/PageTransition";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navigation } from "@/components/Navigation";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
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
      <body className={`${spaceGrotesk.variable} ${manrope.variable} ${caveat.variable} ${fraunces.variable}`}>
        <ThemeProvider defaultTheme="dark" storageKey="portfolio-theme">
          <ViewTransitions>
            <PageTransition>
              <Navigation />
              <main className="pb-24 max-w-4xl mx-auto w-full min-h-screen px-4 sm:px-6 lg:px-8 py-12">
                {children}
              </main>
            </PageTransition>
          </ViewTransitions>
        </ThemeProvider>
      </body>
    </html>
  );
}
