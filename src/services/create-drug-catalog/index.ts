import { authApi } from "../api";
import { CatalogCreate } from "./api-types";


async function create(formData: CatalogCreate) {
  const result = await authApi(`/catalogs`, {
      method: "POST",
      body: JSON.stringify(formData),
  });
  return result;
}

export const CatalogService = {
  create,
};