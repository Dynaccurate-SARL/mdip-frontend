
export interface CatalogCreate {
  name: string;
  version: string;
  country: string;
  notes: string | undefined;
  isCentralCatalog: boolean;
  file: string
}