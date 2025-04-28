import { Montserrat } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import UserContextProvider from "@/providers/user-provider";
import QueryProvider from "@/providers/query-provider";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} antialiased bg-neutral-200`}>
        <QueryProvider>
          <UserContextProvider>{children}</UserContextProvider>
        </QueryProvider>
        <Toaster position="top-center" richColors theme="light" />
      </body>
    </html>
  );
}
