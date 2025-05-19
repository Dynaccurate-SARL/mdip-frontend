import { authApi } from "./api";

export interface MappingTransaction {
  transaction_id: string;
  status: "completed" | "processing" | "created";
  filename: string;
  file_checksum: string;
  created_at: string;
  created_at_tz: string;
  catalog_id: string;
}

async function mappings(catalogId: string) {
  const response = await authApi<MappingTransaction[]>(
    `/transactions/catalogs/${catalogId}`
  );
  if (!response.ok) return [];
  return await response.json();
}

export const TransactionService = {
  mappings,
};
