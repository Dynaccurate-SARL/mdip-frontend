import { Montserrat } from "next/font/google";
import "./globals.css";
import ProvidersWrapper from "@/providers";
import { cookies } from "next/headers";
import { Locale } from "@/locale/i18n-config";
import getDictionary from "@/locale/dictionary";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "500", "600", "700"],
  display: "swap",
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
      <body className={`${montserrat.variable} antialiased bg-neutral-200`}>
        <ProvidersWrapper dictionary={dictionary}>{children}</ProvidersWrapper>
      </body>
    </html>
  );
}
