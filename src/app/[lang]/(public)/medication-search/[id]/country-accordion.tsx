// components/country-accordion.tsx
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";
import Flag from "react-world-flags";
import { CountryType } from "@/services/catalogs";
import { DrugMapping } from "@/services/mapping";
import { countryNames } from "@/services/catalogs";
import { DataTreeView } from "@/components/tree-view/data-tree-view";
import { Accordion } from "@/components/ui/accordion";

export function CountryAccordion({
  country,
  mappings,
}: {
  country: CountryType;
  mappings: DrugMapping[];
}) {
  return (
    <AccordionItem value={country}>
      <AccordionTrigger className="border rounded-md cursor-pointer no-underline hover:no-underline p-4">
        <div className="flex items-center gap-3 w-full">
          <Flag
            code={country === "UK" ? "GBR" : country} //fix
            height={24}
            width={36}
            className="rounded-xs"
          />
          <div className="text-left">
            <div className="font-medium">{countryNames[country]} ({country})</div>
            <div className="text-sm text-muted-foreground">
              {mappings.length} medication{mappings.length !== 1 ? 's' : ''}
            </div>
          </div>
        </div>
      </AccordionTrigger>
      <AccordionContent>
        <Accordion type="multiple" className="flex flex-col gap-2 mt-2">
          {mappings.map((mapping, index) => (
            <Card key={mapping.id} className="px-3 py-2 rounded-sm border-1 border-slate-200 shadow-none">
              <AccordionItem value={mapping.id}>
                <AccordionTrigger className="py-2 text-sm cursor-pointer no-underline hover:no-underline">
                  {mapping.drug_name}
                </AccordionTrigger>
                <AccordionContent className="flex flex-col gap-y-2 text-xs">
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
          ))}
        </Accordion>
      </AccordionContent>
    </AccordionItem>
  );
}