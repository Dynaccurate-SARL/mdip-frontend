import FixedHeader from "@/components/fixed-header";
import LoginForm from "@/components/app/login-form";
import { Seo } from "@/components/seo";

export default function AdminPage() {
  return (
    <>
      <Seo title="Login" />
      <div className="flex items-center justify-center w-full h-full">
        <LoginForm />
      </div>
    </>


  );
}
