"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { useTheme } from "next-themes"
import { motion, AnimatePresence } from "framer-motion"
import { Sun, Moon, Menu, X } from "lucide-react"
import { FaInstagram, FaYoutube } from "react-icons/fa"

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
]

const ease = [0.76, 0, 0.24, 1] as const

export function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => setMounted(true), [])

  // Lock page scroll while the full-screen menu is open; close it on Escape.
  useEffect(() => {
    if (!mobileMenu) return
    const html = document.documentElement
    const prev = html.style.overflow
    html.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileMenu(false)
    window.addEventListener("keydown", onKey)
    return () => {
      html.style.overflow = prev
      window.removeEventListener("keydown", onKey)
    }
  }, [mobileMenu])

  const themeIcon = mounted ? (theme === "dark" ? <Sun size={20} /> : <Moon size={20} />) : <div className="w-5 h-5" />

  return (
    <nav className={`fixed top-0 left-0 w-full ${mobileMenu ? "z-[70]" : "z-50"} bg-white/80 dark:bg-primary/80 backdrop-blur-lg shadow-sm py-3`}>
      <div className="max-w-7xl mx-auto px-5 md:px-6 flex items-center justify-between">
        <Link href="/" className="relative z-[60] flex items-center gap-3" onClick={() => setMobileMenu(false)}>
          <Image
            src="/logo.png"
            alt="SS CONSTRUCTIONS & ARCHITECTS Logo"
            width={36}
            height={36}
            className="object-contain rounded bg-white p-0.5"
          />
          {/* Full name on desktop, stacked two-line name on phones and tablets */}
          <span className="hidden xl:inline-block text-xl font-display font-bold tracking-tight text-primary dark:text-white">
            SS CONSTRUCTIONS & ARCHITECTS
          </span>
          <span className="xl:hidden flex flex-col leading-none text-primary dark:text-white">
            <span className="font-display font-bold text-[15px] tracking-tight">SS CONSTRUCTIONS</span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-muted mt-1">& Architects</span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium uppercase tracking-wider text-primary dark:text-white hover:text-accent transition-colors group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all group-hover:w-full" />
            </Link>
          ))}
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            aria-label="Toggle theme"
          >
            {themeIcon}
          </button>
        </div>

        <div className="lg:hidden flex items-center gap-1 relative z-[60]">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2.5 text-primary dark:text-white"
            aria-label="Toggle theme"
          >
            {themeIcon}
          </button>
          <button
            onClick={() => setMobileMenu((v) => !v)}
            className="p-2.5 text-primary dark:text-white"
            aria-label={mobileMenu ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenu}
          >
            <motion.span key={mobileMenu ? "x" : "menu"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} className="block">
              {mobileMenu ? <X size={24} /> : <Menu size={24} />}
            </motion.span>
          </button>
        </div>
      </div>

      {/* Full-screen mobile menu: panel drops down, links rise in one by one */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            className="lg:hidden fixed inset-0 h-[100svh] bg-white dark:bg-primary flex flex-col px-6 pt-24 pb-10"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.7, ease }}
          >
            <ul className="flex-1 flex flex-col justify-center gap-1">
              {links.map((link, i) => (
                <li key={link.href} className="overflow-hidden">
                  <motion.div
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "110%" }}
                    transition={{ duration: 0.6, ease, delay: 0.15 + i * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenu(false)}
                      className="flex items-baseline gap-4 py-2 text-5xl font-display font-bold text-primary dark:text-white active:text-accent"
                    >
                      <span className="text-xs font-sans font-semibold tracking-[0.2em] text-accent dark:text-accent-light">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {link.label}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="border-t border-gray-200 dark:border-gray-800 pt-6 flex items-center justify-between text-sm"
            >
              <a href="tel:+918668067088" className="font-medium text-primary dark:text-white">
                +91 86680 67088
              </a>
              <div className="flex items-center gap-5 text-primary dark:text-white">
                <a
                  href="https://www.instagram.com/ss_constructions_architect"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <FaInstagram size={20} />
                </a>
                <a href="https://youtube.com/@s.sconstructions" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                  <FaYoutube size={20} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
