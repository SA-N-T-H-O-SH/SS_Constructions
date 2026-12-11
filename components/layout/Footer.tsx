import Link from "next/link"
import Image from "next/image"
import { FaInstagram, FaYoutube } from "react-icons/fa"
import { Button } from "@/components/ui/Button"

export function Footer() {
  return (
    <footer className="bg-primary text-white dark:bg-gray-950 pt-16 md:pt-24 pb-24 md:pb-8">
      <div className="max-w-7xl mx-auto px-5 md:px-6 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 mb-12 md:mb-16">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Image
              src="/logo.png"
              alt="SS CONSTRUCTIONS & ARCHITECTS Logo"
              width={36}
              height={36}
              className="object-contain rounded bg-white p-0.5"
            />
            <h3 className="text-xl font-display font-bold">SS CONSTRUCTIONS & ARCHITECTS</h3>
          </div>
          <p className="text-gray-400 leading-relaxed">
            Redefining spaces with timeless architecture. Let&apos;s create something iconic together.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-4 uppercase tracking-widest text-sm">Quick Links</h4>
          <ul className="space-y-3">
            {["About", "Services", "Projects", "Contact"].map((l) => (
              <li key={l}>
                <Link href={`#${l.toLowerCase()}`} className="text-gray-400 hover:text-white transition">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4 uppercase tracking-widest text-sm">Connect With Us</h4>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/ss_constructions_architect?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition flex items-center gap-2"
              >
                <FaInstagram size={20} className="text-accent" />
                <span>Instagram</span>
              </a>
              <span className="text-gray-600">|</span>
              <a
                href="https://youtube.com/@s.sconstructions?si=-afy0uVcLISPddfH"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition flex items-center gap-2"
              >
                <FaYoutube size={20} className="text-accent" />
                <span>YouTube</span>
              </a>
            </div>
            <div className="mt-2">
              <p className="text-xs text-gray-500 mb-2">Scan to follow on Instagram:</p>
              <div className="w-[100px] h-[100px] relative rounded-lg overflow-hidden bg-white p-1 border border-white/10 shadow-sm">
                <Image
                  src="/instagram-qr.png"
                  alt="SS Constructions Instagram QR Code"
                  fill
                  className="object-contain"
                  sizes="100px"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 pt-8 px-5 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} SS CONSTRUCTIONS & ARCHITECTS. All rights reserved.
      </div>
    </footer>
  )
}