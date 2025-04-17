"use client";
// import { fromSnakeToCamel } from "@/lib/utils/parsers";
// import UserAvatar from "@/components/shared/user-avatar";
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
// import { UserResponseType } from "@/services/users/api-types";

export type Roles = "root" | "admin" | "doctor" | "nurse";

export type UserType = {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  roles: Roles[];
  email1?: string;
  email2?: string;
  phone1?: string;
  phone2?: string;
  avatar?: string;
  department?: string;
};

type UserDataType = {
  user?: UserType;
  setUser: (user?: UserType) => void;
  logout: () => void;
  update: (accessToken?: string) => Promise<void>;
  getAvatarComponent: (size?: number) => ReactElement;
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

//   useEffect(() => {
//     // console.log("user provider mount");
//     mountUpdate();
//   }, [router]);

//   function logout() {
//     router.push("/logout");
//   }

//   async function mountUpdate() {
//     const token = Cookies.get("x-access-token");
//     if (token) {
//       // console.log(`token: ${token}`);
//       // console.log(`is expired: ${isExpired(token)}`);
//     }
//     // console.log(`user object: ${user}`);
//     if (token && !user) {
//       // console.log("user update");
//       await update(token);
//       // console.log("user updated");
//     }
//   }

//   async function update(accessToken?: string) {
//     const response = accessToken
//       ? await api<UserResponseType>("/users/me", {
//           headers: { Authorization: `Bearer ${accessToken}` },
//         })
//       : await authApi<UserResponseType>("/users/me");
//     if (response.status === 200) {
//       const userData = fromSnakeToCamel<UserType>(await response.json());
//       // console.log(`userdata: ${userData}`);
//       setUser(userData);
//     }
//   }

//   function getAvatarComponent(size?: number) {
//     if (!user) return <></>;

//     const avatarInitials = user.firstName[0] + user.lastName[0];
//     return (
//       <UserAvatar
//         src={user.avatar}
//         avatarInitials={avatarInitials}
//         size={size ?? 40}
//         className="rounded-full"
//       />
//     );
//   }

//   return (
//     <UserContext.Provider
//       value={{ user, setUser, logout, update, getAvatarComponent }}
//     >
//       {props.children}
//     </UserContext.Provider>
//   );
}
