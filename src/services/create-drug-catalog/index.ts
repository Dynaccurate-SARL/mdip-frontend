import { authApi, uploadFormData } from "../api";
import { CatalogCreate } from "./api-types";


async function create(formData: CatalogCreate) {
  const form = new FormData();

  form.append("name", formData.name);
  form.append("country", formData.country);
  form.append("is_central", String(formData.is_central));
  form.append("file", formData.file);
  if (formData.notes) {
    form.append("notes", formData.notes);
  }
  if (formData.version) {
    form.append("version", formData.version);
  }

  console.log(form)
  const result = await uploadFormData(`/catalogs`, form);
  return result;
}

export const CatalogService = {
  create,
};