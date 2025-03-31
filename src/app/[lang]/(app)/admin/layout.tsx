import FixedHeader from "@/components/fixed-header";
import { Seo } from "@/components/seo";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <FixedHeader />
      <main className="flex items-center justify-center min-h-screen px-4 sm:px-6 pt-16 pb-8">
        {children}
      </main>
    </>
  );
}
