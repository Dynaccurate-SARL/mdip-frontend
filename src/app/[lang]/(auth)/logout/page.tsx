"use client";

import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Logout() {
  const router = useRouter();

  useEffect(() => {
    Cookies.remove("x-access-token");
    setTimeout(() => {
      router.push("/login");
    }, 500);
  }, [router]);

  return (
    <div
      className="h-screen w-screen"
      style={{
        background:
          "radial-gradient(circle, rgba(170, 255, 184, 0.75) 0%, rgba(4, 226, 255, 0.75) 100%)",
      }}
    ></div>
  );
}
