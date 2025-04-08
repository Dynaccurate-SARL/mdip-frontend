"use client"
import logo from "@assets/logo-sargasso.png"
import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"

export default function FixedHeader() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isSheetOpen, setIsSheetOpen] = useState(false)

  const MenuItem: React.FC<{ 
    href: string; 
    children: React.ReactNode; 
    className?: string 
  }> = ({ href, children, className }) => (
    <Link href={href} className={className} onClick={() => setIsSheetOpen(false)}>
      {children}
    </Link>
  );
  
  const menuItems = [
    { href: "/login", label: "Admin Area", isButton: true },
    { href: "/", label: "Home" },
    { href: "#", label: "About Us" },
    { href: "#", label: "Pharmacogenomics" },
    { href: "#", label: "Technologies" },
    { href: "#", label: "Medication Search" },
  ];

  const menuItemStyle = "text-sm font-medium text-gray-700 hover:text-gray-900"
  const buttonItemStyle = "text-sm font-medium text-gray-700 hover:text-gray-900 flex items-center gap-2"

  // Handle scroll effect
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
      <div className="max-w-[95vw] md:max-w-[90vw] lg:max-w-[90vw] mx-auto flex items-center justify-between h-16 px-4">
        <Link href="/">
          <Image
            src={logo}
            alt="NGI Sargasso Logo"
            width={180}
            height={50}
            className="object-contain h-8"
            priority
          />
        </Link>

        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="focus:outline-none">
              <Menu className="h-10 w-10" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[80%] sm:w-[350px]">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <nav className="flex flex-col gap-4 mt-8 p-4">
              {menuItems.map((item, index) => item.isButton ? (
                <MenuItem key={index} href={item.href}>
                  <Button size="sm" className={buttonItemStyle}>
                    {item.label}
                  </Button>
                </MenuItem>
              ) : (
                <MenuItem key={index} href={item.href} className={menuItemStyle}>
                  {item.label}
                </MenuItem>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-indigo-700 to-cyan-700"></div>
    </header>
  )
}
