import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import { ViewTransitions } from "next-view-transitions";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Harsh Dodiya | Senior Frontend Developer",
  description: "Senior Frontend Developer with 10+ years of experience. Specializing in React, Next.js, TypeScript, and building exceptional user experiences.",
  keywords: ["Frontend Developer", "React", "Next.js", "TypeScript", "Portfolio"],
  authors: [{ name: "Harsh Dodiya" }],
  openGraph: {
    title: "Harsh Dodiya | Senior Frontend Developer",
    description: "Senior Frontend Developer with 10+ years of experience",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" scroll-smooth suppressHydrationWarning>
      <body className={`${spaceGrotesk.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <ViewTransitions>
            {children}
          </ViewTransitions>
        </ThemeProvider>
      </body>
    </html>
  );
}
