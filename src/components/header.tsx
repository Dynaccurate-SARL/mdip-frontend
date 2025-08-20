import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import MobileMenu from "./mobile-menu";

function NavLinks({
  href,
  children,
  className = "",
  prefetch = null,
}: {
  href: string;
  children: string;
  className?: string;
  prefetch?: boolean | null;
}) {
  return (
    <Link
      href={href}
      prefetch={prefetch}
      className={cn(
        "flex flex-col justify-center items-center text-center h-full lg:px-2 text-sm xl:px-3.5 font-medium",
        "text-muted-foreground transition-colors hover:text-sky-50 hover:bg-sky-500",
        className
      )}
    >
      <span className="transition-transform duration-200 hover:scale-105">
        {children}
      </span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/70 backdrop-blur shadow-lg">
      <div className="container flex h-16 md:h-24 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/assets/logo.png"
            alt="Logo"
            width={40}
            height={40}
            className="hidden md:block object-contain -rotate-15 mr-2"
          />

          <h1 className="w-full md:w-56 text-lg font-bold text-sky-500 break-words">
            Medications Data Interoperability&nbsp;Project
          </h1>
        </Link>

        <nav className="hidden lg:flex items-center h-full">
          <NavLinks href="/">Home</NavLinks>
          <NavLinks href="/pharmacogenomics">Pharmacogenomics</NavLinks>
          <NavLinks href="/technologies">Technologies</NavLinks>
          <NavLinks href="/about">About&nbsp;Us</NavLinks>
          <NavLinks href="/blog">Blog</NavLinks>
          <NavLinks href="/medication-search">Medication&nbsp;Search</NavLinks>
          <NavLinks
            href="/admin"
            prefetch={false}
            className="hover:bg-indigo-500"
          >
            Admin
          </NavLinks>
        </nav>

        <div className="lg:hidden">
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
