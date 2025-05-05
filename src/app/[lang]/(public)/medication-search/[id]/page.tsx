import { NoResultsFound } from "@/components/no-results-found";
import { DataTreeView } from "@/components/tree-view/data-tree-view";
import { Badge } from "@/components/ui/badge";
import { api } from "@/services/api";

export interface CentralDrugMappingDto {
  drug: {
    id: string;
    drug_name: string;
    drug_code: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    properties?: { [key: string]: any };
  };
  mappings: Array<{
    id: string;
    drug_name: string;
    drug_code: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    properties?: { [key: string]: any };
    country:
      | "ATC"
      | "CA"
      | "EU"
      | "FR"
      | "US"
      | "UK"
      | "SE"
      | "RO"
      | "PL"
      | "LV"
      | "IE"
      | "ES"
      | "BE";
  }>;
}

export default async function MedicationMappingDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const response = await api<CentralDrugMappingDto>(`/mappings/${id}`);

  if (!response.ok)
    return (
      <div className="text-center text-lg">
        <NoResultsFound
          searchTerm={id}
          message="No medications found"
        />
      </div>
    );

  const { drug, mappings } = await response.json();

  return (
    <div className="flex-1 flex py-8 flex-col gap-2 mx-auto container bg-white/85 shadow-md">
      {/* Drug Info */}
      <h1 className="text-3xl font-bold">{drug.drug_name}</h1>
      <Badge variant="outline" className="text-sm">
        {drug.drug_code}
      </Badge>
      <DataTreeView data={drug.properties} className="rounded-none border-0 shadow-none p-0" headerClassName="p-1" contentClassName="px-2" />

      {/* Mappings */}
      <p className="text-gray-500 mt-6 mb-2">Mappings are listed below:</p>
      <div className="space-y-6">
        {mappings.map((mapping) => (
          <DataTreeView
            key={mapping.id}
            title={drug.drug_name}
            description={
              <Badge variant="outline" className="text-sm mt-2">
              {drug.drug_code}
            </Badge>
            }
            data={mapping.properties}
            className="rounded-md"
          />
        ))}
      </div>
    </div>
  );
}
