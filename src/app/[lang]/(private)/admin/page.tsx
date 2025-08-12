import { Book, BookOpenText, BrushCleaning, Check, GitBranch, Info } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cookies } from "next/headers";
import { HelloAdmin } from "./hello-admin";
import { DashboardService } from "@/services/dashboard";
import { LinkButton } from "@/components/ui/link-button";
import { MedicationSearchResetButton } from "./reset-action";

export default async function AdminPage() {
  const serverCookies = await cookies();
  const stats = await DashboardService.stats(serverCookies);

  const hasCatalog =
    stats.total_catalogs.total && stats.total_catalogs.total > 0 ? true : false;
  const hasMappings =
    stats.total_mappins.total && stats.total_mappins.total > 0 ? true : false;

  return (
    <>
      <section className="mb-8">
        <HelloAdmin />
      </section>

      {/* Quick Stats */}
      <section className="grid gap-4 md:grid-cols-3">
        <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle>Central Catalog</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold pl-1">
              {stats.central_catalog.status === "completed" && (
                <div className="grid grid-cols-[30px_auto] items-center gap-2 text-md">
                  <Check size={28} className="text-green-600" />
                  Imported
                </div>
              )}
              {stats.central_catalog.status === "created" && (
                <div className="grid grid-cols-[30px_auto] items-center gap-2 text-md">
                  <Info size={24} className="text-yellow-600" />
                  Created
                </div>
              )}
              {stats.central_catalog.status === "processing" && (
                <div className="grid grid-cols-[30px_auto] items-center gap-2 text-md">
                  <Info size={24} className="text-yellow-600" />
                  Processing
                </div>
              )}
              {!stats.central_catalog.status && (
                <div className="grid grid-cols-[30px_auto] items-center gap-2 text-md">
                  <Info size={24} className="text-red-600" />
                  Pending Import
                </div>
              )}
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle>Total Catalogs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold pl-1">
              {stats.total_catalogs.total ?? 0}
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle>Mappings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold pl-1">
              {stats.total_mappins.total ?? 0}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Main Actions */}
      <section>
        <h2 className="text-xl font-semibold text-indigo-800 mt-8 mb-4">
          Main Actions
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="bg-white shadow-sm hover:shadow-md transition-all hover:translate-y-[-2px] cursor-pointer border-l-4 border-l-sky-600 min-h-60 justify-between">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-sky-100 p-3">
                  <Book className="h-6 w-6 text-sky-600" />
                </div>
                <CardTitle>Create Drug Catalog</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>Add a new drug catalog.</CardDescription>
            </CardContent>
            <CardFooter>
              <LinkButton
                href="/admin/create-drug-catalog"
                variant="outline"
                className="w-full transition-transform duration-200 hover:scale-105 hover:bg-sky-300/30 hover:border-sky-300"
              >
                Access
              </LinkButton>
            </CardFooter>
          </Card>

          {hasCatalog && (
            <Card className="bg-white shadow-sm hover:shadow-md transition-all hover:translate-y-[-2px] cursor-pointer border-l-4 border-l-purple-600 min-h-60 justify-between">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-purple-100 p-3">
                    <BookOpenText className="h-6 w-6 text-purple-600" />
                  </div>
                  <CardTitle>Inspect Catalogs</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  View the imported catalogs and the drugs contained within
                  them.
                </CardDescription>
              </CardContent>
              <CardFooter>
                <LinkButton
                  href="/admin/catalogs"
                  variant="outline"
                  className="w-full transition-transform duration-200 hover:scale-105 hover:bg-purple-300/30 hover:border-purple-300"
                >
                  Access
                </LinkButton>
              </CardFooter>
            </Card>
          )}

          <Card className="bg-white shadow-sm hover:shadow-md transition-all hover:translate-y-[-2px] cursor-pointer border-l-4 border-l-emerald-600 min-h-60 justify-between">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-emerald-100 p-3">
                  <GitBranch className="h-6 w-6 text-emerald-600" />
                </div>
                <CardTitle>Upload Mappings</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Create relationships between a catalog and the central catalog.
              </CardDescription>
            </CardContent>
            <CardFooter>
              <LinkButton
                href="/admin/upload-mappings"
                variant="outline"
                className="w-full transition-transform duration-200 hover:scale-105 hover:bg-emerald-300/30 hover:border-emerald-300"
              >
                Access
              </LinkButton>
            </CardFooter>
          </Card>

          {hasMappings && (
            <Card className="bg-white shadow-sm hover:shadow-md transition-all hover:translate-y-[-2px] cursor-pointer border-l-4 border-l-red-600 min-h-60 justify-between">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-red-100 p-3">
                    <BrushCleaning className="h-6 w-6 text-red-600" />
                  </div>
                  <CardTitle>Reset Cache</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  This action will reset the cache of the medication search.
                </CardDescription>
              </CardContent>
              <CardFooter>
                <MedicationSearchResetButton className="w-full transition-transform duration-200 hover:scale-105 hover:bg-red-300/30 hover:border-red-300">
                  Reset
                </MedicationSearchResetButton>
              </CardFooter>
            </Card>
          )}

          {/* <Card className="bg-white shadow-sm hover:shadow-md transition-all hover:translate-y-[-2px] cursor-pointer border-l-4 border-l-purple-600">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-purple-100 p-3">
                  <BarChart3 className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle>View Reports</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Access statistics and reports on catalog and mapping usage.
              </CardDescription>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                Access
              </Button>
            </CardFooter>
          </Card> */}
        </div>
      </section>
    </>
  );
}
