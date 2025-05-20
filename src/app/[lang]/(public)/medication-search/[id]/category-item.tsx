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

export function CategoryItem({
  country,
  mappings,
}: {
  country: CountryType;
  mappings: DrugMapping[];
}) {
  return (
    <>
      <Card className="px-3 py-0 rounded-sm border-1 border-slate-500 shadow-blue-700">
        <AccordionItem value={country}>
          <AccordionTrigger>
            <div className="flex gap-3 items-center">
              <Flag
                code={country}
                height={16}
                width={36}
                className="rounded-xs"
              />
              {country}
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <Accordion type="single" className="w-full space-y-4">
              {mappings.map((mapping) => (
                <MappingItem key={mapping.id} mapping={mapping} />
              ))}
            </Accordion>
          </AccordionContent>
        </AccordionItem>
      </Card>
    </>
  );
}
