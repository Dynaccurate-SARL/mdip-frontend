import type { Metadata } from "next";
import { DataTreeView } from "@/components/tree-view/data-tree-view";
import { Accordion } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { CategoryItem } from "./category-item";
import { MappingService } from "@/services/mapping";
import { CountryType } from "@/services/catalogs";
import { textNormalize } from "@/lib/utils";
import { DrugByIdResponse, DrugService } from "@/services/drugs";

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
  params: { id: string };
}) {

  const { id } = params;
  const drugData = await DrugService.getDrugById(id);

  const parentMappings = drugData.mapping_parents?.length > 0
    ? await Promise.all(
        drugData.mapping_parents.map(parentId => 
          MappingService.getById(parentId).catch(() => null)
        )
      )
    : null;

  return (
    <div className="flex-1 flex py-8 flex-col mx-auto container bg-white/85 shadow-md">
      {/* Drug Info */}
      <h2 className="text-xl md:text-2xl lg:text-2xl text-blue-500 font-bold mt-2 mb-4">
        {textNormalize(drugData.drug_name)}
      </h2>
      <div className="space-x-2 mt-2">
        {Array.isArray(drugData.mapping_parents) && drugData.mapping_parents.length > 0 &&
          <Badge variant="outline" className="text-sm bg-yellow-300">
            PGx
          </Badge>
        }
        <Badge variant="outline" className="text-sm">
          {drugData.drug_code}
        </Badge>
      </div>
      <DataTreeView
        data={drugData?.properties}
        className="mt-4"
      />

      {/* Mappings */}
      <p className="text-blue-500 text-md font-bold mt-6 mb-2">
        Mappings
      </p>

      {parentMappings ? (
        <>
        <Accordion type="multiple" className="flex flex-col gap-y-2 w-full">
          {Object.entries(parentMappings).map(([countryCode, items]) => {
            return (
              <CategoryItem
                key={countryCode}
                country={countryCode as CountryType}
                mappings={items}
              />
            );
          })}
        </Accordion>
        </>
      ) : (
        <div className="text-sm text-slate-500">
          This drug does not have a Pharmacogenomics Flag, 
          and we don't provide further information about it.
        </div>
      )}
    </div>
  );
}
