import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif, Outfit } from "next/font/google";
import { MotionProvider } from "@/components/motion-provider";
import { site } from "@/lib/site";
import { visitorPhoneCss, visitorPhoneScript } from "@/lib/visitor-phones";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const display = Outfit({
  variable: "--font-display",
  weight: "600",
  subsets: ["latin"],
});

// Only for the one accented word in a headline (see <Accented>).
const serif = Instrument_Serif({
  variable: "--font-serif",
  weight: "400",
  style: "italic",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    siteName: site.name,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f5fb",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${display.variable} ${serif.variable} h-full`}
      // The script below adds data-visitor-audience before React loads.
      suppressHydrationWarning
    >
      <head>
        {/* Which phone numbers this visitor sees (src/lib/visitor-phones.ts). Runs before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: visitorPhoneScript }} />
        <style dangerouslySetInnerHTML={{ __html: visitorPhoneCss }} />
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
