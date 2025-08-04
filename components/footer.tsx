"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <footer className="w-full py-12 bg-black text-white border-t border-gray-800">
      <div className="container px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center space-x-2">
          <Link href="/" className="flex items-center" onClick={() => scrollToSection("hero")}>
            <Image src="/images/zippoker-logo.png" alt="ZipPoker Logo" width={30} height={30} className="mr-2" />
            <span className="text-xl font-bold">ZipPoker</span>
          </Link>
        </div>
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          <Button variant="link" asChild className="text-gray-300 hover:text-white px-0">
            <Link href="/privacy-policy">Privacy Policy</Link>
          </Button>
          <Button variant="link" asChild className="text-gray-300 hover:text-white px-0">
            <Link href="/terms-of-use">Terms of Use</Link>
          </Button>
          <Button variant="link" asChild className="text-gray-300 hover:text-white px-0">
            <Link href="/contact">Contact</Link>
          </Button>
        </nav>
        <p className="text-sm text-gray-500 text-center md:text-right">&copy; 2025 ZipPoker. All rights reserved.</p>
      </div>
    </footer>
  )
}
