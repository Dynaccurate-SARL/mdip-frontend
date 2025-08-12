import { ReadonlyRequestCookies } from "next/dist/server/web/spec-extension/adapters/request-cookies";
import { authApi, PaginationResponse } from "./api";

export type CatalogStatus = "created" | "processing" | "completed" | "failed";
export type CountryType =
  | "XX"
  | "EU"
  //------------
  | "AT"
  | "BE"
  | "BG"
  | "CA"
  | "CY"
  | "CZ"
  | "DK"
  | "EE"
  | "ES"
  | "EU"
  | "FI"
  | "FR"
  | "GR"
  | "HR"
  | "HU"
  | "IE"
  | "IT"
  | "LT"
  | "LU"
  | "LV"
  | "MT"
  | "NL"
  | "PL"
  | "PT"
  | "RO"
  | "SE"
  | "SI"
  | "SK"
  | "UK"
  | "US";

export const countryNames: Record<CountryType, string> = {
  XX: "Central",
  EU: "European Union",
  AT: "Austria",
  BE: "Belgium",
  BG: "Bulgaria",
  CA: "Canada",
  CY: "Cyprus",
  CZ: "Czech Republic",
  DK: "Denmark",
  EE: "Estonia",
  ES: "Spain",
  FI: "Finland",
  FR: "France",
  GR: "Greece",
  HR: "Croatia",
  HU: "Hungary",
  IE: "Ireland",
  IT: "Italy",
  LT: "Lithuania",
  LU: "Luxembourg",
  LV: "Latvia",
  MT: "Malta",
  NL: "Netherlands",
  PL: "Poland",
  PT: "Portugal",
  RO: "Romania",
  SE: "Sweden",
  SK: "Slovakia",
  SI: "Slovenia",
  UK: "United Kingdom",
  US: "United States"
};


export interface CatalogData {
  id: string;
  name: string;
  country: CountryType;
  version: string;
  notes: string;
  is_central: boolean;
  status: CatalogStatus;
}

async function getById(id: string, serverCookies?: ReadonlyRequestCookies) {
  const response = await authApi<CatalogData>(
    `/catalogs/${id}`,
    {
      next: {
        revalidate: 60 * 60 * 24 * 7,
        tags: ["catalogBasicInfo", id],
      },
      cache: "force-cache",
    },
    serverCookies
  );
  if (!response.ok) return null;
  const jsonData = await response.json();
  return jsonData;
}

async function paged(page: number, itemsPerPage: number, name: string = "") {
  const response = await authApi<PaginationResponse<CatalogData>>(
    `/p/catalogs?page=${page}&psize=${itemsPerPage}&name=${name}`
  );
  if (!response.ok) return null;
  const jsonData = await response.json();
  return jsonData;
}

interface CatalogOptions {
  central: CatalogData;
  catalogs: CatalogData[];
}

async function selectOptions() {
  const result = await paged(1, 10000);
  console.log(result);
  if (!result) return null;

  return {
    central: result.data.find((c) => c.is_central),
    catalogs: result.data.filter(
      (c) => !c.is_central && c.status === "completed"
    ),
  } as CatalogOptions;
}

interface CatalogCreate {
  catalogName: string;
  catalogVersion: string;
  country: string;
  file: File;
  notes?: string;
  isCentral?: boolean;
}

async function create(payload: CatalogCreate) {
  const formData = new FormData();

  formData.append("name", payload.catalogName);
  formData.append("version", payload.catalogVersion);
  formData.append("country", payload.country);
  formData.append("is_central", payload.isCentral ? "true" : "false");
  formData.append("file", payload.file);
  if (payload.notes) {
    formData.append("notes", payload.notes);
  }

  return await authApi<CatalogData>("/catalogs", {
    method: "POST",
    body: formData,
  });
}

export const CatalogService = {
  create,
  getById,
  paged,
  selectOptions,
};
