import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ScrollProgressBar } from "@/components/elvarqon-ui";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Elvarqon Technologies | Global Talent Acquisition & Staffing",
    template: "%s | Elvarqon Technologies",
  },
  description:
    "Enterprise IT & Non-IT talent acquisition, US staffing solutions (W2, C2C, 1099, RPO), and executive search across India and the United States.",
  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#091526",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${newsreader.variable} scroll-smooth`}
    >
      <body className="min-h-screen w-full bg-[#091526] text-[#091526] font-sans antialiased selection:bg-[#D4AF37]/30 selection:text-white">
        <ScrollProgressBar />
        <SiteHeader />
        <main className="w-full overflow-x-hidden">{children}</main>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
