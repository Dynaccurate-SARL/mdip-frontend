import { api, authApi, PaginationResponse } from "./api";

export interface DrugsApiResponse {
  drug_id: string;
  drug_name: string;
  drug_code: string;
}

export type DrugByIdResponse = {
  id: string;
  catalog_id: string;
  country: string;
  mapping_parents: string[];
  drug_code: string;
  drug_name: string;
  properties: object;
};

type SearchDrugsPayload = {
  name: string;
  country: string;
}

/////

async function searchSuggestions<T extends { id: string; text: string }>(
  drugnc: string
) {
  const response = await api<DrugsApiResponse[]>(`/drugs?drugnc=${drugnc}`);
  if (!response.ok) {
    return [];
  }
  const data = await response.json();
  return data.map((item) => {
    return {
      id: item.drug_id,
      text: item.drug_name,
    } as T;
  });
}

async function searchDrugs(payload: SearchDrugsPayload) {
  const response = await api<DrugsApiResponse[]>(
    `/drugs/country/${payload.country}?drugnc=${payload.name}`
  );
  const result = await response.json();
  if (!response.ok) return [];
  return result;
}

async function getDrugById(drug_id: string) {
  const response = await api<DrugByIdResponse>(`/drugs/${drug_id}`);
  return await response.json();
}

export interface DrugDataItem {
  id: string;
  catalog_id: string;
  drug_code: string;
  drug_name: string;
  properties: Record<string, string | number | boolean>;
}

async function paged(
  catalogId: string,
  page: number,
  itemsPerPage: number,
  drugnc: string = ""
) {
  const drugncQuery = drugnc.length >= 3 ? `&drugnc=${drugnc}` : "";
  const response = await authApi<PaginationResponse<DrugDataItem>>(
    `/p/drugs?page=${page}&psize=${itemsPerPage}&catalog=${catalogId}` +
      drugncQuery
  );
  if (!response.ok) return null;
  const jsonData = await response.json();
  return jsonData;
}

export const DrugService = {
  searchSuggestions,
  getDrugByCountry: searchDrugs,
  getDrugById,
  paged,
};
