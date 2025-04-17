import { Montserrat } from "next/font/google";
import "./globals.css";
import UserContextProvider from "@/providers/user-provider";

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
        <UserContextProvider>{children}</UserContextProvider>
      </body>
    </html>
  );
}
