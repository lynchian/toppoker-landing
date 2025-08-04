"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu } from "lucide-react"

export function Header() {
  const [isSheetOpen, setIsSheetOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsSheetOpen(false) // Close sheet after clicking a link
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 text-white py-4 px-4 md:px-6 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <Link href="/" className="flex items-center" onClick={() => scrollToSection("hero")}>
          <Image src="/images/zippoker-logo.png" alt="ZipPoker Logo" width={40} height={40} className="mr-2" />
          <span className="text-2xl font-bold">ZipPoker</span>
        </Link>
      </div>
      <nav className="hidden md:flex items-center space-x-6">
        <Button variant="ghost" onClick={() => scrollToSection("why-play")} className="text-white hover:text-gray-300">
          Why ZipPoker?
        </Button>
        <Button variant="ghost" onClick={() => scrollToSection("ai-coach")} className="text-white hover:text-gray-300">
          AI Coach
        </Button>
        <Button
          onClick={() => scrollToSection("early-access")}
          className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl"
        >
          Join Waitlist
        </Button>
      </nav>
      <div className="md:hidden">
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6 text-white" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-black text-white border-gray-800">
            <div className="flex flex-col items-center gap-6 pt-10">
              <Link href="/" className="flex items-center" onClick={() => scrollToSection("hero")}>
                <Image src="/images/zippoker-logo.png" alt="ZipPoker Logo" width={40} height={40} className="mr-2" />
                <span className="text-2xl font-bold">ZipPoker</span>
              </Link>
              <Button
                variant="ghost"
                onClick={() => scrollToSection("why-play")}
                className="w-full text-white hover:text-gray-300"
              >
                Why ZipPoker?
              </Button>
              <Button
                variant="ghost"
                onClick={() => scrollToSection("ai-coach")}
                className="w-full text-white hover:text-gray-300"
              >
                AI Coach
              </Button>
              <Button
                onClick={() => scrollToSection("early-access")}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl"
              >
                Join Waitlist
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
