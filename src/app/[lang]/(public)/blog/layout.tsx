import { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <section className="flex-1 flex h-full container bg-white/85 shadow-md flex-col py-8">
      {children}
    </section>
  );
}
