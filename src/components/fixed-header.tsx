"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export default function FixedHeader() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-sm" : "bg-background"
      }`}
    >
      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#46318B] to-[#009DA7]"></div>
      <div className="container flex items-center justify-between h-16 px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo-sargasso.png"
            alt="NGI Sargasso Logo"
            width={180}
            height={50}
            className="object-contain h-8 w-auto sm:h-10 md:h-auto"
            priority
          />
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm font-medium hover:text-primary">
            Home
          </Link>
          <Link href="/admin">
            <Button size="sm" className="bg-[#46318B] hover:bg-[#46318B]/90 text-white">
                Admin Area
            </Button>
          </Link>
        </nav>

        <Sheet>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" className="focus:outline-none">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[80%] sm:w-[350px]">
            <div className="mt-6 mb-8">
              <Image
                src="/images/logo-ngi-sargasso.png"
                alt="NGI Sargasso Logo"
                width={150}
                height={40}
                className="object-contain"
              />
            </div>
            <nav className="flex flex-col gap-4 mt-8">
              <Link href="/" className="text-sm font-medium hover:text-primary">
                Home
              </Link>     
              <Button size="sm" className="w-full bg-[#46318B] hover:bg-[#46318B]/90 text-white">
                Admin Area
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}

