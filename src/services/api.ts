import Cookies from "js-cookie";
import { ReadonlyRequestCookies } from "next/dist/server/web/spec-extension/adapters/request-cookies";

export interface TypedResponse<T> extends Response {
  json<J = T>(): Promise<J>;
}

export interface PaginationResponse<TData> {
  data: TData[];
  page: number;
  limit: number;
  total: number;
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
  const response = await fetch(url, buildOptions(accessToken, init));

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

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    body: formData,
  });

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
