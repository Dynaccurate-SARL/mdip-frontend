
export interface CatalogCreate {
  name: string;
  version: string;
  country: string;
  notes: string | undefined;
  is_central: boolean;
  file: string;
}