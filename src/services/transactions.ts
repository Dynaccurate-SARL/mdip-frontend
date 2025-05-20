import { authApi } from "./api";

export interface ImportTransaction {
  transaction_id: string;
  status: "completed" | "processing" | "created";
  filename: string;
  file_checksum: string;
  created_at: string;
  created_at_tz: string;
  catalog_id: string;
}

async function catalogImport(catalogId: string) {
  const response = await authApi<ImportTransaction[]>(
    `/transactions/catalogs/${catalogId}`
  );
  if (!response.ok) return [];
  return await response.json();
}

export interface MappingTransaction {
  transaction_id: string;
  status: "completed" | "processing" | "created";
  filename: string;
  file_checksum: string;
  created_at: string;
  created_at_tz: string;
  catalog_id: string;
  mapping_id: string;
  related_catalog_id: string;
}

async function catalogMapping(catalogId: string) {
  const response = await authApi<MappingTransaction[][]>(
    `/transactions/catalogs/${catalogId}/mappings`
  );
  if (!response.ok) return [];
  return await response.json();
}

async function verify(transactionId: string) {
  const response = await authApi<{ valid: boolean }>(
    `/transactions/${transactionId}/verify`
  );
  if (!response.ok) return undefined;
  const data = await response.json();
  return data.valid;
}

export const TransactionService = {
  catalogImport,
  catalogMapping,
  verify,
};
