import { authApi } from "./api";

interface createMappingType {
  file: File;
  catalogTo: string;
}

export async function createMapping(payload: createMappingType) {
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
