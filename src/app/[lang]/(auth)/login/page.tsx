import LoginForm from "@/components/app/login-form";
import { isTokenExpired } from "@/lib/jwt";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

async function checkAuth() {
  const userCookies = await cookies();

  const access = userCookies.get("x-access-token");
  if (!access) return;

  if (!isTokenExpired(access.value)) redirect("/admin");
}

export default async function LoginPage() {
  await checkAuth();

  return (
    <div
      className="h-screen flex justify-center items-center bg-gradient-radial"
      style={{
        background:
          "radial-gradient(circle, rgba(170, 255, 184, 0.75) 0%, rgba(4, 226, 255, 0.75) 100%)",
      }}
    >
      <LoginForm />
    </div>
  );
}
