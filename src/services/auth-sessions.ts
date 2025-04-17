import { api } from "@/services/api";
import Cookies from "js-cookie";

async function refreshAccessToken() {
  const refreshToken = Cookies.get("x-refresh-token");
  if (!refreshToken) return false;

  const res = await api("/refresh", {
    method: "POST",
    headers: {
      "x-refresh-token": refreshToken,
    },
  });
  if (res.status === 200) {
    const json = (await res.json()) as {
      access_token: string;
      refresh_token: string;
      token_type: string;
    };
    Cookies.set("x-access-token", json.access_token);
    Cookies.set("x-refresh-token", json.refresh_token);
    return json.access_token;
  }
  return false;
}

async function getNewAccessTokenOnServer(refreshToken: string) {
  const res = await api("/refresh", {
    method: "POST",
    headers: {
      "x-refresh-token": refreshToken,
    },
  });
  if (res.status === 200) {
    const json = (await res.json()) as {
      access_token: string;
      refresh_token: string;
      token_type: string;
    };
    return json.access_token;
  }
}

export const AuthenticationService = {
  refreshAccessToken,
  getNewAccessTokenOnServer,
};
