import { NextRequest } from "next/server";
import { detectAndRedirect } from "./locale/detection";

export async function middleware(request: NextRequest) {
  // rewrite pathname to include locale
  const locale = detectAndRedirect(request);
  if (locale) return locale;
}

export const config = {
  matcher: ["/((?!api|logout|_next/static|_next/image|assets|favicon.ico).*)"],
};
