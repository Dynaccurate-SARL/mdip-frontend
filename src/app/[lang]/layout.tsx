import FixedHeader from "@/components/fixed-header";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <FixedHeader />
      <main className="bg-neutral-200 min-h-[calc(100vh-4rem)]">
        <div className="container bg-neutral-100 p-2 mx-auto border-x-1 shadow-md">
          {children}
        </div>
      </main>
    </>
  );
}
