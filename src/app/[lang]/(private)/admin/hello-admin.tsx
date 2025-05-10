"use client";

import { LinkButton } from "@/components/ui/link-button";
import { UserContext } from "@/providers/user-provider";
import { useContext } from "react";

export function HelloAdmin() {
  const { user } = useContext(UserContext);
  const name = user?.name ?? "admin";

  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-indigo-800">
          Admin Dashboard
        </h1>
        <p className="mt-1 text-lg text-indigo-800">
          Hello, {name}! Welcome back.
        </p>
      </div>
      <LinkButton href="/logout" variant="defaultIndigo">
        Logout
      </LinkButton>
    </div>
  );
}
