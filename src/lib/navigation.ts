export function pushRoute(path: string) {
    if (typeof window !== "undefined")
      window.location.href = window.location.origin + encodeURI(path);
  }
  
  export function renameSearchParams(
    searchParams: { name: string; value: string }[]
  ) {
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      for (const item of searchParams) url.searchParams.set(item.name, item.value);
      window.history.pushState({}, "", url);
    }
  }
  
  export function getSearchParams(name: string) {
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      return url.searchParams.get(name) || undefined;
    }
  }
  