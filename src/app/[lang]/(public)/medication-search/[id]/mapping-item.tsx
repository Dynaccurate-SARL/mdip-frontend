import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DataTreeView } from "@/components/tree-view/data-tree-view";
import { DrugMapping } from "@/services/mapping";
import { textNormalize } from "@/lib/utils";


export function MappingItem({ mapping }: { mapping: DrugMapping }) {
  return (
    <Card className="px-3 py-0 rounded-sm border-1 border-slate-300 shadow-none">
      <AccordionItem value={mapping.id}>
        <AccordionTrigger>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="break-words">
                {textNormalize(mapping.drug_name)}
              </CardTitle>
              <CardDescription>
                <Badge variant="outline" className="text-sm mt-2">
                  {mapping.drug_code}
                </Badge>
              </CardDescription>
            </div>
          </div>
        </AccordionTrigger>
        <AccordionContent className="space-y-4">
          <DataTreeView
            key={mapping.id}
            data={mapping.properties}
            className="rounded-md p-0 border-0 shadow-none"
          />
        </AccordionContent>
      </AccordionItem>
    </Card>
  );
}
