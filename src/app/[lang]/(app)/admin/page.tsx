import FixedHeader from "@/components/fixed-header";

export default function AdminPage() {
  return (
    <div className="min-h-screen">
      <FixedHeader />
      <main className="flex items-center justify-center min-h-screen px-4 sm:px-6 pt-16 pb-8">
        <div className="flex items-center justify-center w-screen">
          Admin
        </div>
      </main>
    </div>
  );
}
  

