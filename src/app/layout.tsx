import "./globals.css";
import UserContextProvider from "@/providers/user-provider";
import QueryProvider from "@/providers/query-provider";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { Toaster } from "@/components/ui/sonner";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="antialiased"
        style={{
          background:
            "linear-gradient(90deg,rgba(4, 226, 255, 0.185) 0%, rgba(255, 255, 255, 1) 50%, rgba(4, 226, 255, 0.185) 100%)",
        }}
      >
        <NuqsAdapter>
          <QueryProvider>
            <UserContextProvider>{children}</UserContextProvider>
          </QueryProvider>
        </NuqsAdapter>
        <Toaster position="top-center" richColors theme="light" />
      </body>
    </html>
  );
}
