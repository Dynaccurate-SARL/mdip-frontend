import Cookies from 'js-cookie';
import { v4 as uuidv4 } from 'uuid';

/**
 * Returns the value of the cookie 'x'. If it does not exist, creates one with a random UUID.
 * @param key The key of the cookie to retrieve or create.
 * @returns The value of the cookie 'x'.
 */
export function getOrCreateCookie(key: string): string {
  let cookieValue = Cookies.get(key);

  if (!cookieValue) {
    cookieValue = uuidv4();
    Cookies.set(key, cookieValue, { expires: 7 });
  }

  return cookieValue;
}
