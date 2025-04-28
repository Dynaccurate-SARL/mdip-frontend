import "./globals.css";
import { cookies } from "next/headers";
import { Locale } from "@/locale/i18n-config";
import UserContextProvider from "@/providers/user-provider";
import QueryProvider from "@/providers/query-provider";
import { Toaster } from "@/components/ui/sonner";


async function getLocaleCookie() {
  const cookieStore = await cookies();
  const lang = cookieStore.get("lang");
  return (lang ? lang.value : "en") as Locale;
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gradient-to-b from-sky-100 to-sky-200">
        <QueryProvider>
          <UserContextProvider>{children}</UserContextProvider>
        </QueryProvider>
        <Toaster position="top-center" richColors theme="light" />
      </body>
    </html>
  );
}
