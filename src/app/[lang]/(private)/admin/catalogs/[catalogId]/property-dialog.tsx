import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { DataTreeView } from "@/components/tree-view/data-tree-view";
import { Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { textNormalize } from "@/lib/utils";

export function DrugPropertyDialog({
  drugName,
  drugCode,
  properties,
}: {
  drugName: string;
  drugCode: string;
  properties: Record<string, string | number | boolean | null>;
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="flex w-full justify-center items-center cursor-pointer hover:text-indigo-500 transition-transform duration-200 hover:scale-120">
          <Eye />
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-5xl">
        <DialogHeader>
          <DialogTitle>{textNormalize(drugName)}</DialogTitle>
          <DialogDescription>
            <Badge variant="outline">{drugCode}</Badge>
          </DialogDescription>
        </DialogHeader>
        <div className="overflow-auto max-h-[60vh]">
          <DataTreeView
            data={properties}
            className="rounded-md p-0 border-0 shadow-none"
            contentClassName="px-0"
          />
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button
              type="button"
              variant="defaultIndigo"
              className="w-full md:w-24 transition-all duration-300"
            >
              Close
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
