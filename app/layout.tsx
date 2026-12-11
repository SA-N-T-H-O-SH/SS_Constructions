import type { Metadata, Viewport } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/providers/ThemeProvider"
import { LenisProvider } from "@/components/providers/LenisProvider"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Preloader } from "@/components/layout/Preloader"
import { AnimatedCursor } from "@/components/ui/AnimatedCursor"
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar"
import { BackToTop } from "@/components/ui/BackToTop"
import { FloatingContact } from "@/components/ui/FloatingContact"
import { MotionProvider } from "@/components/providers/MotionProvider"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" })

export const metadata: Metadata = {
  title: "SS CONSTRUCTIONS & ARCHITECTS | Architecture & Construction Portfolio",
  description: "SS CONSTRUCTIONS & ARCHITECTS showcases innovative design, architectural excellence, and premium spaces.",
  openGraph: {
    title: "SS CONSTRUCTIONS & ARCHITECTS | Architecture & Construction Portfolio",
    description: "Transforming ideas into timeless spaces through expert construction, architecture, and design.",
    url: "https://www.ssconstructions.com",
    siteName: "SS CONSTRUCTIONS & ARCHITECTS",
    images: [{ url: "https://picsum.photos/1200/630?random=og", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SS CONSTRUCTIONS & ARCHITECTS | Architecture & Construction Portfolio",
    description: "Transforming ideas into timeless spaces through expert construction, architecture, and design.",
    images: ["https://picsum.photos/1200/630?random=og"],
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#111111" },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <body className="font-sans bg-surface dark:bg-surface-dark text-primary dark:text-white transition-colors">
        <ThemeProvider>
          <MotionProvider>
          <LenisProvider>
            <Preloader />
            <ScrollProgressBar />
            <Navbar />
            <main>{children}</main>
            <Footer />
            <BackToTop />
            <FloatingContact />
            <AnimatedCursor />
          </LenisProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}