import FixedHeader from "@/components/fixed-header";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <FixedHeader />
      <main className="bg-neutral-50 xl:mx-20 shadow-md py-4 px-6 justify-center overflow-y-auto h-[calc(100vh-4rem)] mt-[4rem]">
        {children}
      </main>
    </>
  );
}
