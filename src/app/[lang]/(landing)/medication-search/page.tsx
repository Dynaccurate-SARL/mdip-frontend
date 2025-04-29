import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Info, MapPin, Search } from "lucide-react";

export default function MedicationSearchPage() {
  return (
    <>
      <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 ">
        <div className="flex w-full lg:w-3/6 mx-auto text-center flex-col justify-center space-y-4 px-4 md:px-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
              Medication Search
            </h1>
            <p className="max-w-[600px] text-muted-foreground md:text-xl">
              Find international equivalents by searching for a medication
              below.
            </p>
          </div>
          <div className="flex flex-col gap-2 min-[400px]:flex-row">
            <div className="flex-1 relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search for a medication..."
                className="w-full pl-8 bg-background"
              />
            </div>
            <Button>Search</Button>
          </div>
        </div>
      </section>
    </>
  );
}
