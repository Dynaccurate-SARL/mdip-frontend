import Footer from "@/components/footer";
import { Header } from "@/components/header";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { cerror, clog } from "@/lib/utils";
import { isTokenExpired } from "@/lib/jwt";

async function checkAuth() {
  const userCookies = await cookies();

  const access = userCookies.get("x-access-token");
  if (!access) {
    cerror("Access token not found, redirecting to login page.");
    redirect("/login")
  };

  if (isTokenExpired(access.value)) {
    clog("Token expired, redirecting to login page.");
    redirect("/login");
  }
}

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await checkAuth();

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
