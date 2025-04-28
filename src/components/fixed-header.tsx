"use client"
import mdipLogo from "@assets/mdip-logo.png"
import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"
import { HeaderTitle } from "./ui/custom-texts"
import { useBreakpoint } from "@/lib/utils"

export default function FixedHeader() {
  const [isSheetOpen, setIsSheetOpen] = useState(false)

  const { isSM_640, isMD_768, isLG_1024, isXL } = useBreakpoint()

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
    { href: "#", label: "About\u00A0Us" },
    { href: "#", label: "Pharmacogenomics" },
    { href: "#", label: "Technologies" },
    { href: "#", label: "Blog" },
    { href: "#", label: "Medication\u00A0Search" },
    { href: "/login", label: "Admin Area", isButton: true },
  ];

  const menuItemStyle = "text-sm font-semibold text-sky-600 hover:text-sky-100"

  return (
    <header
      className="fixed flex flex-col items-center top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/95 shadow-lg"
    >
      <div className="w-full max-w-full md:max-w-[95vw] lg:max-w-[90vw] flex items-center justify-between h-22 px-4">
        <div className="flex h-22 items-center justify-start">
            <Image
              src={mdipLogo}
              alt="logo"
              className="object-contain h-[80%] w-auto"
            />

          <HeaderTitle className="ml-4 mt-3">
            <div>Medications&nbsp;Data</div>
            <div>Interoperability&nbsp;Project</div>
          </HeaderTitle>
        </div>

        {isXL ? (
          <nav className="flex items-center gap-6">
            {menuItems.map((item, index) => item.isButton ? (
              <MenuItem key={index} href={item.href}>
          <Button size="sm" variant={"default"}>
            {item.label}
          </Button>
              </MenuItem>
            ) : (
              <MenuItem key={index} href={item.href} className={`${menuItemStyle}, mx-2`}>
          {item.label}
              </MenuItem>
            ))}
          </nav>
        ) : (
          <>
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetTrigger asChild className="lg:hidden">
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
                      <Button size="sm" variant={"default"}>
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
          </>
        )}


      </div>

    </header>
  )
}
