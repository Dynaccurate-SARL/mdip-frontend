"use client"
import mdipLogo from "@assets/mdip-logo.png"
import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"
import { PageTitle } from "./ui/custom-texts"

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
    { href: "/", label: "Home" },
    { href: "#", label: "About Us" },
    { href: "#", label: "Pharmacogenomics" },
    { href: "#", label: "Technologies" },
    { href: "#", label: "Medication Search" },
    { href: "/login", label: "Admin Area", isButton: true },
  ];

  const menuItemStyle = "text-sm font-semibold text-sky-700 hover:text-sky-100"
  const buttonItemStyle = "bg-sky-500 hover:bg-sky-700/90 text-white"


  return (
    // all provisory
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white"
    >
      <div className="max-w-[95vw] md:max-w-[90vw] lg:max-w-[90vw] mx-auto flex items-center justify-between h-22 px-4">
        <div className="flex h-22 items-center justify-start">
            <Image
              src={mdipLogo}
              alt="logo"
              className="object-contain h-[80%] w-auto"
            />

          <PageTitle className="ml-4 mt-3 text-sky-500 drop-shadow-[0_2px_2px_rgba(0,0,0,0.15)]">
            <div>Medications Data</div>
            <div>Interoperability Project</div>
          </PageTitle>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          {menuItems.map((item, index) => item.isButton ? (
            <MenuItem key={index} href={item.href}>
              <Button size="sm" className={buttonItemStyle}>
                {item.label}
              </Button>
            </MenuItem>
          ) : (
            <MenuItem key={index} href={item.href} className={`${menuItemStyle}, mx-2`}>
              {item.label}
            </MenuItem>
          ))}
        </nav>

        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger asChild className="md:hidden">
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
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-sky-500"></div>
    </header>
  )
}
