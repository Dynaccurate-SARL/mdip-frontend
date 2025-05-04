import { jwtDecode } from "jwt-decode";
import { cwarn, cerror } from "./utils";

interface DecodedToken {
  exp: number;
}

export function isTokenExpired(token: string): boolean {
  try {
    const decoded: DecodedToken = jwtDecode<DecodedToken>(token);

    if (!decoded.exp) {
      cwarn("Token does not contain the 'exp' field.");
      return true;
    }

    const currentTimeUtc = Math.floor(new Date().getTime() / 1000);
    return decoded.exp < currentTimeUtc;
  } catch (err) {
    cerror("Error decoding the token:", err);
    return true;
  }
}
