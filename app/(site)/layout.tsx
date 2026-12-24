import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { agentsBootScript } from "@/components/site/agents-store-boot";
import { person } from "@/content/site";
import "./site.css";

// Self-hosted so builds never depend on Google Fonts being reachable.
const archivo = localFont({
  src: "./fonts/archivo.woff2",
  weight: "100 900",
  variable: "--font-archivo",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

const title = `${person.name}, ${person.role}`;
const description =
  "Applied AI engineer in Mumbai building agentic workflows, hybrid RAG and real-time conversational products with Python, LangGraph, TypeScript and Next.js.";

export const metadata: Metadata = {
  metadataBase: new URL(person.url),
  title,
  description,
  alternates: { canonical: "/new" },
  openGraph: { title, description, type: "website", url: "/new" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#0b0b0c", colorScheme: "dark" };

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: agentsBootScript }} />
      </head>
      <body>
        {children}
        <Analytics />
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-XLX95L7YXB" strategy="lazyOnload" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XLX95L7YXB');`}
        </Script>
      </body>
    </html>
  );
}
