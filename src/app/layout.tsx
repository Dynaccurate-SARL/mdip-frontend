import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ProvidersWrapper from "@/providers";
import { cookies } from "next/headers";
import { Locale } from "@/locale/i18n-config";
import getDictionary from "@/locale/dictionary";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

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
  const lang = await getLocaleCookie();
  const dictionary = await getDictionary(lang);

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ProvidersWrapper dictionary={dictionary}>{children}</ProvidersWrapper>
      </body>
    </html>
  );
}
