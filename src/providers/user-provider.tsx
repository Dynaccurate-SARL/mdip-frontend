"use client";

import { api, authApi } from "@/services/api";
import { usePathname, useRouter } from "next/navigation";
import Cookies from "js-cookie";
import {
  createContext,
  ReactNode,
  useCallback,
  useEffect,
  useState,
} from "react";

export type UserType = {
  name: string;
  email: string;
};

type UserDataType = {
  user?: UserType;
  setUser: (user?: UserType) => void;
  update: (accessToken?: string) => Promise<void>;
};

export const UserContext = createContext<UserDataType>({} as UserDataType);

export default function UserContextProvider(props: { children?: ReactNode }) {
  const [user, setUser] = useState<UserType | undefined>();
  const pathname = usePathname();
  const router = useRouter();

  const update = useCallback(
    async (accessToken?: string) => {
      const response = accessToken
        ? await api<UserType>("/me", {
            headers: { Authorization: `Bearer ${accessToken}` },
          })
        : await authApi<UserType>("/me");
      if (response.status === 200) {
        const userData = await response.json();
        setUser(userData);
      }
      if (response.status === 401) {
        setUser(undefined);
        Cookies.remove("x-access-token");
        if (pathname.includes("/admin")) router.push("/login");
      }
    },
    [pathname, router]
  );

  const mountUpdate = useCallback(async () => {
    const token = Cookies.get("x-access-token");

    if (token && !user) {
      await update(token);
    }
  }, [user, update]);

  useEffect(() => {
    mountUpdate();
  }, [mountUpdate]);

  return (
    <UserContext.Provider value={{ user, setUser, update }}>
      {props.children}
    </UserContext.Provider>
  );
}
