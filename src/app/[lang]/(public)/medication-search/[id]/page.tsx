import type { Metadata } from "next";
import { DataTreeView } from "@/components/tree-view/data-tree-view";
import { Accordion } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { DrugMapping, MappingService } from "@/services/mapping";
import { CountryType } from "@/services/catalogs";
import { textNormalize } from "@/lib/utils";
import { DrugService } from "@/services/drugs";
import Flag from "react-world-flags";
import { CountryAccordion } from "./country-accordion";


export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const data = await DrugService.getDrugById(id);

  const formattedName = data.drug_name

  return {
    title: `${formattedName} | MDID`,
    description: `${data.drug_code} - ${data.drug_name}`,
  };
}


export default async function MedicationMappingDetails({
  params,
  searchParams, 
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ country?: string }>;
}) {
  const { id } = await params;
  const { country } = await searchParams; 
  
  const drugData = await DrugService.getDrugById(id);

  const parentMappings = drugData.mapping_parents?.length > 0
    ? await Promise.all(
        drugData.mapping_parents.map(parentId => 
          MappingService.getById(parentId).catch(() => undefined)
        )
      )
    : [];

  const groupedByCountry: Record<string, DrugMapping[]> = {};
  
  if (parentMappings[0]?.mappings) {
    Object.entries(parentMappings[0].mappings).forEach(([countryCode, mappingsArray]) => {
      if (country && countryCode === country) return; 
      
      if (!groupedByCountry[countryCode]) {
        groupedByCountry[countryCode] = [];
      }
      groupedByCountry[countryCode].push(...mappingsArray);
    });
  }

  console.log(groupedByCountry)

  return (
    <div className="flex-1 flex py-8 flex-col mx-auto container bg-white/85 shadow-md">
      {/* Drug Info */}
      <h2 className="text-xl md:text-2xl lg:text-2xl text-blue-500 font-bold mt-2 mb-4">
        {textNormalize(drugData.drug_name)}
      </h2>
      <div className="space-x-2 mt-2">
        {country && ( 
          <Badge variant="outline" className="text-sm py-1">
            <div className="text-xs text-muted-foreground">Country:</div>
            <Flag
              code={country}
              width={25}
              className="rounded-xs"
            />
          </Badge>
        )}
        {Array.isArray(drugData.mapping_parents) && drugData.mapping_parents.length > 0 &&
          <Badge variant="outline" className="text-sm bg-yellow-300">
            PGx
          </Badge>
        }
        <Badge variant="outline" className="text-sm">
          <div className="text-xs text-muted-foreground">Code:</div> {drugData.drug_code}
        </Badge>
      </div>
      <DataTreeView
        title="Properties"
        data={drugData?.properties}
        className="mt-4"
      />

      {/* Mappings */}
      <p className="text-blue-500 text-md font-bold mt-6 mb-2">
        Other countries equivalents
      </p>

      {Object.keys(groupedByCountry).length > 0 ? (
        <Accordion
          type="multiple"
          className="flex flex-col gap-y-2 w-full mt-3"
        >
          {Object.entries(groupedByCountry).map(([countryCode, mappings]) => (
            <CountryAccordion
              key={countryCode}
              country={countryCode as CountryType}
              mappings={mappings}
            />
          ))}
        </Accordion>
      ) : (
        <div className="text-sm text-slate-500">
          This drug does not have a Pharmacogenomics Flag, 
          and we don't provide further information about it.
        </div>
      )}
    </div>
  );
}
