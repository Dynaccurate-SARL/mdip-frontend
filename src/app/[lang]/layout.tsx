import FixedHeader from "@/components/fixed-header"

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <FixedHeader />
      <main className="bg-[#F7F7F7] w-[100vw] h-[100vh]">
        {children}
      </main>
    </>
  );
}
