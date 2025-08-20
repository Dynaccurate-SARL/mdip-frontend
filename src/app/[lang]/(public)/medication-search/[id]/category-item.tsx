import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";
import { MappingItem } from "./mapping-item";
import Flag from "react-world-flags";
import { CountryType } from "@/services/catalogs";
import { DrugMapping } from "@/services/mapping";
import { countryNames } from "@/services/catalogs";
import { DataTreeView } from "@/components/tree-view/data-tree-view";


export function CategoryItem({
  country,
  mapping,
}: {
  country: CountryType;
  mapping: DrugMapping;
}) {

  return (
    <>
      <Card className="px-3 py-0 rounded-sm border-1 border-slate-300 shadow-none">
        <AccordionItem value={country}>
          <AccordionTrigger className="cursor-pointer no-underline hover:no-underline">
            <div className="flex flex-col gap-3 w-full h-full">
              <div className="flex gap-x-2 text-xs text-muted-foreground items-center">
                <Flag
                  code={country}
                  height={16}
                  width={36}
                  className="rounded-xs"
                />
                <div>{countryNames[country]} ({country})</div>
              </div>
              {mapping.drug_name}
            </div>
          </AccordionTrigger>
          <AccordionContent className="flex flex-col gap-y-3 text-xs">
            <div>Drug code: {mapping.drug_code}</div>
            <div>Drug ID: {mapping.id}</div>
            <DataTreeView
              title="Properties"
              data={mapping.properties}
              className="mt-2"
            />

          </AccordionContent>
        </AccordionItem>
      </Card>
    </>
  );
}
