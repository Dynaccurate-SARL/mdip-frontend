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
        className="bg-white xl:mx-20 py-4 px-6 mt-[4rem] pb-[30px] min-h-screen"
        style={{
          minHeight: "calc(100vh - 4rem - 90px)",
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
