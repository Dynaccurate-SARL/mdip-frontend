import { clog } from "@/lib/utils";
import { authApi } from "./api";

interface PageResponse {
  data: CatalogData[];
}

export interface CatalogData {
  id: string;
  name: string;
  country: string;
  version: string;
  notes: string;
  is_central: boolean;
  status: string;
}

export interface Catalogs {
  central: CatalogData;
  catalogs: CatalogData[];
}

export async function getCatalogs() {
  const response = await authApi<PageResponse>(
    "/p/catalogs?page=1&psize=10000"
  );
  clog("Catalogs response", response);
  if (!response.ok) return null;

  const data = await response.json();

  return {
    central: data.data.find((c) => c.is_central),
    catalogs: data.data.filter((c) => !c.is_central)
  } as Catalogs
}


