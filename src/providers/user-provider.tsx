"use client";
import { clog } from "@/lib/utils";
import { api, authApi } from "@/services/api";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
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
  logout: () => void;
  update: (accessToken?: string) => Promise<void>;
};

function isExpired(token: string) {
  try {
    const payloadBase64 = token.split(".")[1];
    const decodedPayload = JSON.parse(
      Buffer.from(payloadBase64, "base64").toString("utf8")
    );

    if (!decodedPayload.exp) return true;

    const currentTime = Math.floor(Date.now() / 1000);
    return decodedPayload.exp < currentTime;
  } catch (error) {
    console.error("JWT error", error);
    return true;
  }
}

export const UserContext = createContext<UserDataType>({} as UserDataType);

export default function UserContextProvider(props: { children?: ReactNode }) {
  const [user, setUser] = useState<UserType | undefined>();
  const router = useRouter();

  const update = useCallback(async (accessToken?: string) => {
    const response = accessToken
      ? await api<UserType>("/me", {
          headers: { Authorization: `Bearer ${accessToken}` },
        })
      : await authApi<UserType>("/me");
    if (response.status === 200) {
      const userData = await response.json();
      setUser(userData);
    }
  }, []);

  const mountUpdate = useCallback(async () => {
    const token = Cookies.get("x-access-token");
    if (token) {
      clog(`token: ${token}`);
      clog(`is expired: ${isExpired(token)}`);
    }
    clog(`user object: ${user}`);
    if (token && !user) {
      clog("user update");
      await update(token);
      clog("user updated");
    }
  }, [user, update]);

  useEffect(() => {
    clog("user provider mount");
    mountUpdate();
  }, [mountUpdate]);

  function logout() {
    router.push("/logout");
  }

  return (
    <UserContext.Provider
      value={{ user, setUser, logout, update }}
    >
      {props.children}
    </UserContext.Provider>
  );
}
