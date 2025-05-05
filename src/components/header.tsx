import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

function NavLinks({
  href,
  children,
  className = "",
}: {
  href: string;
  children: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex flex-col justify-center items-center text-center h-full px-2 lg:px-3 font-medium",
        "text-muted-foreground transition-colors hover:text-sky-50 hover:bg-sky-500",
        className
      )}
    >
      {children}
    </Link>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/85 backdrop-blur  shadow-lg">
      <div className="container flex h-24 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/assets/logo.png"
            alt="Logo"
            width={40}
            height={40}
            className="object-contain -rotate-15 mr-2"
          />
          <div>
            <h1 className="text-lg font-bold text-sky-500">Medications Data</h1>
            <p className="text-lg font-bold text-sky-500">
              Interoperability Project
            </p>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center h-full">
          <NavLinks href="/about">About Us</NavLinks>
          <NavLinks href="/pharmacogenomics">Pharmacogenomics</NavLinks>
          <NavLinks href="/technologies">Technologies</NavLinks>
          <NavLinks href="/blog">Blog</NavLinks>
          <NavLinks href="/medication-search">Medication Search</NavLinks>
          <NavLinks href="/admin" className="hover:bg-indigo-500">
            Admin
          </NavLinks>
        </nav>

        <Button variant="outline" size="icon" className="lg:hidden">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6"
          >
            <line x1="4" x2="20" y1="12" y2="12" />
            <line x1="4" x2="20" y1="6" y2="6" />
            <line x1="4" x2="20" y1="18" y2="18" />
          </svg>
        </Button>
      </div>
    </header>
  );
}
