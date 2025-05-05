import Footer from "@/components/footer";
import { Header } from "@/components/header";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-custom-radial">
      <Header />
      <main className="space-y-6 flex-1 flex flex-col">{children}
      </main>
      <Footer />
    </div>
  );
}
