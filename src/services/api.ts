import Cookies from "js-cookie";
import { pushRoute } from "@/lib/navigation";
import { ReadonlyRequestCookies } from "next/dist/server/web/spec-extension/adapters/request-cookies";
import { redirect } from "next/navigation";
import { AuthenticationService } from "./auth-sessions";

// export interface ErrorDetailResponse {
//   detail: string
// }

export interface TypedResponse<T> extends Response {
  json<J = T>(): Promise<J>;
}

function buildOptions(accessToken?: string, init?: RequestInit) {
  if (init?.body && init.body instanceof FormData) {
    const headers = {
      ...init?.headers,
      Authorization: `Bearer ${accessToken}`,
    };
    return { ...init, headers };
  }

  const headers = {
    ...init?.headers,
    "Content-Type": "application/json",
    Authorization: `Bearer ${accessToken}`,
  };
  return { ...init, headers };
}

export async function authApi<TJson>(
  input: RequestInfo | URL,
  init?: RequestInit | undefined,
  userCookiesFromServer?: ReadonlyRequestCookies
) {
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
  const url = `${BASE_URL}${input}`;

  const accessToken = userCookiesFromServer
    ? userCookiesFromServer.get("x-access-token")?.value
    : Cookies.get("x-access-token");
  let response = await fetch(url, buildOptions(accessToken, init));

  // client side: refresh access token and try again
  if (response.status === 401 && !userCookiesFromServer) {
    const refreshedAT = await AuthenticationService.refreshAccessToken();
    if (refreshedAT)
      response = await fetch(url, buildOptions(refreshedAT, init));
    else pushRoute("/logout");
  }

  // server side: get a new access token only to fetch the data
  if (response.status === 401 && !!userCookiesFromServer) {
    const refreshToken = userCookiesFromServer.get("x-refresh-token")?.value;
    if (refreshToken) {
      const accessToken = await AuthenticationService.getNewAccessTokenOnServer(
        refreshToken
      );
      response = await fetch(url, buildOptions(accessToken, init));
      if (response.status === 401) redirect("/logout");
      return response as TypedResponse<TJson>;
    }
    redirect("/logout");
  }
  return response as TypedResponse<TJson>;
}

export async function authApiForm<TJson>(
  path: string,
  formData: FormData,
  userCookiesFromServer?: ReadonlyRequestCookies
): Promise<TypedResponse<TJson>> {
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
  const url = `${BASE_URL}${path}`;

  const accessToken = userCookiesFromServer
    ? userCookiesFromServer.get("x-access-token")?.value
    : Cookies.get("x-access-token");

  let response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    body: formData,
  });

  // (client-side)
  if (response.status === 401 && !userCookiesFromServer) {
    const refreshedAT = await AuthenticationService.refreshAccessToken();
    if (refreshedAT) {
      response = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${refreshedAT}`,
        },
        body: formData,
      });
    } else {
      // pushRoute("/logout");
      throw new Error("Failed to refresh token");
    }
  }

  // (server-side)
  if (response.status === 401 && userCookiesFromServer) {
    const refreshToken = userCookiesFromServer.get("x-refresh-token")?.value;
    if (refreshToken) {
      const newAccessToken =
        await AuthenticationService.getNewAccessTokenOnServer(refreshToken);
      response = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${newAccessToken}`,
        },
        body: formData,
      });
      // if (response.status === 401) redirect("/logout");
    } else {
      // redirect("/logout");
    }
  }
  return response as TypedResponse<TJson>;
}

export async function api<TJson>(
  input: RequestInfo | URL,
  init?: RequestInit | undefined
) {
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
  const url = `${BASE_URL}${input}`;

  const headers = {
    ...init?.headers,
    "Content-Type": "application/json",
  };

  const options = { ...init, headers };
  return (await fetch(url, options)) as TypedResponse<TJson>;
}
