import FixedHeader from "@/components/fixed-header";
import Footer from "@/components/footer";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <FixedHeader />
      <main
        className="bg-white shadow-2xl xl:mx-20 mt-[88px] pb-[30px] min-h-screen"
        style={{
          minHeight: "calc(100vh - 88px - 90px)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {children}
      </main>
      <Footer />
    </>
  );
}
