import type { Metadata } from "next";
import { NoResultsFound } from "@/components/no-results-found";
import { DataTreeView } from "@/components/tree-view/data-tree-view";
import { Accordion } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { CategoryItem } from "./category-item";
import { MappingService } from "@/services/mapping";
import { CountryType } from "@/services/catalogs";
import { textNormalize } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const data = await MappingService.getById(id);

  if (!data) {
    return {
      title: "Medication not Found | MDID",
    };
  }

  const formattedName = data.drug.drug_name.split(" ")[0];

  return {
    title: `${formattedName} | MDID`,
    description: `${data.drug.drug_code} - ${data.drug.drug_name}`,
  };
}

export default async function MedicationMappingDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = await MappingService.getById(id);

  if (!data)
    return (
      <div className="text-center text-lg">
        <NoResultsFound searchTerm={id} message="No medications found" />
      </div>
    );

  return (
    <div className="flex-1 flex py-8 flex-col mx-auto container bg-white/85 shadow-md">
      {/* Drug Info */}
      <h2 className="text-xl md:text-2xl lg:text-2xl text-blue-500 font-bold mt-2 mb-4">
        {textNormalize(data.drug.drug_name)}
      </h2>
      <div className="space-x-2 mt-2">
        <Badge variant="outline" className="text-sm bg-yellow-300">
          FGx
        </Badge>
        <Badge variant="outline" className="text-sm">
          {data.drug.drug_code}
        </Badge>
      </div>
      <DataTreeView
        data={data.drug.properties}
        className="mt-4"
      />

      {/* Mappings */}
      <p className="text-gray-500 mt-6 mb-2">
        International equivalents are listed below:
      </p>

      <Accordion type="multiple" className="flex flex-col gap-y-2 w-full">
        {Object.entries(data.mappings).map(([countryCode, items]) => {
          return (
            <CategoryItem
              key={countryCode}
              country={countryCode as CountryType}
              mappings={items}
            />
          );
        })}
      </Accordion>

      <div className="space-y-6"></div>
    </div>
  );
}
