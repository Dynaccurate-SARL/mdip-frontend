"use client";
import { api, authApi } from "@/services/api";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import {
  createContext,
  ReactElement,
  ReactNode,
  useEffect,
  useState,
} from "react";

export type UserType = {};

type UserDataType = {
  user?: UserType;
  setUser: (user?: UserType) => void;
  logout: () => void;
  update: (accessToken?: string) => Promise<void>;
};

// function isExpired(token: string) {
//   try {
//     const payloadBase64 = token.split(".")[1];
//     const decodedPayload = JSON.parse(
//       Buffer.from(payloadBase64, "base64").toString("utf8")
//     );

//     if (!decodedPayload.exp) return true;

//     const currentTime = Math.floor(Date.now() / 1000);
//     return decodedPayload.exp < currentTime;
//   } catch (error) {
//     console.error("JWT error", error);
//     return true;
//   }
// }

export function fromSnakeToCamel<T>(obj: object): T {
  if (typeof obj !== "object" || obj === null) return obj as T;

  const newObj = Array.isArray(obj) ? [] : {};
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const newKey = key.replace(/([_-][a-z])/gi, ($1) => {
        return $1.toUpperCase().replace("-", "").replace("_", "");
      });
      // @ts-expect-error   because of the any type
      newObj[newKey] = fromSnakeToCamel(obj[key]);
    }
  }
  return newObj as T;
}

export const UserContext = createContext<UserDataType>({} as UserDataType);

export default function UserContextProvider(props: { children?: ReactNode }) {
  const [user, setUser] = useState<UserType | undefined>();
  const router = useRouter();

  useEffect(() => {
    // console.log("user provider mount");
    mountUpdate();
  }, [router]);

  function logout() {
    router.push("/logout");
  }

  async function mountUpdate() {
    const token = Cookies.get("x-access-token");
    if (token) {
      // console.log(`token: ${token}`);
      // console.log(`is expired: ${isExpired(token)}`);
    }
    // console.log(`user object: ${user}`);
    if (token && !user) {
      // console.log("user update");
      await update(token);
      // console.log("user updated");
    }
  }

  async function update(accessToken?: string) {
    const response = accessToken
      ? await api("/me", {
          headers: { Authorization: `Bearer ${accessToken}` },
        })
      : await authApi("/me");
    if (response.status === 200) {
      const userData = fromSnakeToCamel<UserType>(await response.json());
      console.log(`userdata: ${userData}`);
      setUser(userData);
    }
  }

  return (
    <UserContext.Provider
      value={{ user, setUser, logout, update }}
    >
      {props.children}
    </UserContext.Provider>
  );
}
