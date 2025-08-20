import { api, authApi } from "./api";
import { CountryType } from "./catalogs";

interface createMappingType {
  file: File;
  catalogTo: string;
}

async function create(payload: createMappingType) {
  const formData = new FormData();
  formData.append("file", payload.file);

  const response = await authApi(
    `/mappings?catalog_to_id=${payload.catalogTo}`,
    {
      method: "POST",
      body: formData,
    }
  );
  if (response.ok) return true;
  return false;
}

export interface DrugMapping {
  id: string;
  drug_name: string;
  drug_code: string;
  properties?: Record<CountryType, string | number | boolean | null>;
  country: CountryType;
}

export interface CentralDrugMappingAPI {
  drug: {
    id: string;
    drug_name: string;
    drug_code: string;
    properties?: Record<CountryType, string | number | boolean | null>;
  };
  mappings: DrugMapping[];
}

export type CentralDrugMapping = {
  drug: {
      id: string;
      drug_name: string;
      drug_code: string;
      properties?: Record<CountryType, string | number | boolean | null> | undefined;
  };
  mappings: Record<CountryType, DrugMapping[]>;
}

function categorizeByCountry(
  items: DrugMapping[]
): Record<CountryType, DrugMapping[]> {
  return items.reduce(
    (acc: Record<string, DrugMapping[]>, item: DrugMapping) => {
      if (!acc[item.country]) {
        acc[item.country] = [];
      }
      acc[item.country].push(item);
      return acc;
    },
    {}
  );
}

async function getById(id: string) {
  const response = await api<CentralDrugMappingAPI>(`/mappings/${id}`, {
    next: {
      revalidate: 60 * 60 * 24 * 7,
      tags: ["mappings", id],
    },
    cache: "force-cache",
  });
  if (!response.ok) return;
  const { drug, mappings: uncategorizedMappings } = await response.json();
  const mappings = categorizeByCountry(uncategorizedMappings);
  return { drug, mappings };
}

export const MappingService = {
  create,
  getById,
};
