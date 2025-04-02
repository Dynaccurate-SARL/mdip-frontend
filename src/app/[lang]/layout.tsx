import FixedHeader from "@/components/fixed-header";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <FixedHeader />
      <main className="bg-neutral-200 overflow-hidden h-[calc(100vh-4rem)] mt-16">
        <div className="container h-full w-full bg-white mx-auto shadow-md py-4 px-6">
          {children}
        </div>
      </main>
    </>
  );
}
