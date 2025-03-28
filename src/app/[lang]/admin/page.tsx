import FixedHeader from "@/components/fixed-header";
import LoginForm from "@/components/admin/login-form";


export default function AdminPage() {
  return (
    <div className="min-h-screen">
      <FixedHeader />
      <main className="flex items-center justify-center min-h-screen px-4 sm:px-6 pt-16 pb-8">
        <div className="w-full max-w-md">
          <LoginForm />
        </div>
      </main>
    </div>
  );
}
