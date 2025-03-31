import FixedHeader from "@/components/fixed-header";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <FixedHeader />
      <main className="bg-neutral-100 min-h-[calc(100vh-4rem)]">
        {children}
      </main>
    </>
  );
}
