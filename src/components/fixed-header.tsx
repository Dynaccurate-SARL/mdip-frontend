"use client"
import logoSargasso from "@assets/logo-sargasso.png"
import logoPillCheck from "@assets/logo-pillcheck.svg"
import logoDynaccurate from "@assets/logo-dynaccurate.png"
import logoSargassoSmall from "@assets/logo-sargasso-small.png"
import logoPillCheckSmall from "@assets/logo-pillcheck-small.svg"
import logoDynaccurateSmall from "@assets/logo-dynaccurate-small.png"
import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"

export default function FixedHeader() {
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
  const buttonItemStyle = "bg-indigo-700 hover:bg-indigo-700/90 text-white"


  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white"
    >
      <div className="max-w-[95vw] md:max-w-[90vw] lg:max-w-[90vw] mx-auto flex items-center justify-between h-16 px-4">
        <div className="flex h-16 items-center justify-start">
          <Image
            src={logoDynaccurateSmall}
            alt="Dynaccurate Logo"
            width={35}
            className="object-contain h-8 sm:hidden"
            priority
          />
          <Image
            src={logoDynaccurate}
            alt="Dynaccurate Logo"
            width={180}
            className="object-contain h-8 hidden sm:block"
            priority
          />
          <Image
            src={logoPillCheckSmall}
            alt="Pillcheck Logo"
            width={50}
            className="object-contain h-8 sm:hidden"
            priority
          />
          <Image
            src={logoPillCheck}
            alt="Pillcheck Logo"
            width={180}
            className="object-contain h-8 hidden sm:block"
            priority
          />
          <Image
            src={logoSargassoSmall}
            alt="Sargasso Logo"
            width={50}
            className="object-contain h-8 sm:hidden"
            priority
          />
          <Image
            src={logoSargasso}
            alt="Sargasso Logo"
            width={180}
            className="object-contain h-8 hidden sm:block"
            priority
          />
        </div>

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
