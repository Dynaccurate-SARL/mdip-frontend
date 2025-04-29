import { clog } from "@/lib/utils";
import { authApi } from "./api";
import { UUID } from "crypto";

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
    catalogs: data.data.filter((c) => !c.is_central),
  } as Catalogs;
}

interface CatalogCreate {
  catalogName: string;
  catalogVersion: string;
  country: string;
  file: File;
  notes?: string;
  isCentral?: boolean;
}

type CountryType =
  | "ATC"
  | "CA"
  | "EU"
  | "FR"
  | "US"
  | "UK"
  | "SE"
  | "RO"
  | "PL"
  | "LV"
  | "IE"
  | "ES"
  | "BE";
export interface CatalogCreated {
  id: string;
  name: string;
  country: CountryType;
  version: string;
  notes: string;
  is_central: true;
  status: "created" | "processing" | "completed";
  transaction_id: UUID;
}

export async function createCatalog(payload: CatalogCreate) {
  const formData = new FormData();

  formData.append("name", payload.catalogName);
  formData.append("version", payload.catalogVersion);
  formData.append("country", payload.country);
  formData.append("is_central", payload.isCentral ? "true" : "false");
  formData.append("file", payload.file);
  if (payload.notes) {
    formData.append("notes", payload.notes);
  }

  return await authApi<CatalogCreated>("/catalogs", {
    method: "POST",
    body: formData,
  });
}
