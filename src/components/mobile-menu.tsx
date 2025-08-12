"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Separator } from "./ui/separator";
import { Sheet, SheetTitle, SheetContent, SheetTrigger } from "./ui/sheet";

export default function MobileMenu() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navs = [
    { title: "Home", href: "/" },
    { title: "Pharmacogenomics", href: "/pharmacogenomics" },
    { title: "Technologies", href: "/technologies" },
    { title: "About Us", href: "/about" },
    { title: "Blog", href: "/blog" },
    { title: "Medication Search", href: "/medication-search" },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
        <SheetTrigger asChild>
          <button className="cursor-pointer ">
            <Menu className="h-10 w-10 text-stone-800 hover:text-stone-600" />
          </button>
        </SheetTrigger>
        <SheetContent
          side="right"
          showClose={false}
          className="w-[280px] sm:w-[350px] overflow-y-auto"
        >
          <SheetTitle></SheetTitle>

          <nav className="flex flex-col space-y-2">
            {navs.map((item) => {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={
                    "flex items-center py-2 px-3 rounded-md hover:bg-sky-50 transition-colors"
                  }
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.title}
                </Link>
              );
            })}

            <Separator />
            <Link
              href="/admin"
              prefetch={false}
              className="flex items-center py-2 px-3 rounded-md hover:bg-indigo-50 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Admin
            </Link>
          </nav>
        </SheetContent>
      </Sheet>
    </>
  );
}
