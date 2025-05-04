import Footer from "@/components/footer";
import { Header } from "@/components/header";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex h-full container bg-gray-100 shadow-xl flex-col py-8">
        {children}
      </main>
      <Footer />
    </div>
  );
}
