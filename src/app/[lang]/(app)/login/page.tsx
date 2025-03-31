import FixedHeader from "@/components/fixed-header";
import LoginForm from "@/app/[lang]/(app)/login/login-form";
import { Seo } from "@/components/seo";

export default function AdminPage() {
  return (
    <>
      <Seo title="Login" />
      <main className="flex items-center justify-center min-h-screen px-4 sm:px-6 pt-16 pb-8">
        <div className="w-full max-w-md">
          <LoginForm />
        </div>
      </main>
    </>
  );
}
