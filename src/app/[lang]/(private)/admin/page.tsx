import Link from "next/link";
import { Book, Check, GitBranch, Info } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { authApi } from "@/services/api";
import { cookies } from "next/headers";
import { HelloAdmin } from "./hello-admin";

interface AdminStats {
  central_catalog: {
    status: "created" | "processing" | "completed" | null;
  };
  total_catalogs: {
    total: number | null;
  };
  total_mappins: {
    total: number | null;
  };
}

async function getAdminStats(): Promise<AdminStats> {
  const serverCookies = await cookies();
  const response = await authApi<AdminStats>(
    "/admin/stats?kind=all",
    undefined,
    serverCookies
  );
  if (!response.ok) {
    return {
      central_catalog: { status: null },
      total_catalogs: { total: null },
      total_mappins: { total: null },
    } as AdminStats;
  }
  return await response.json();
}

export default async function AdminPage() {
  const stats = await getAdminStats();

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
        <h2 className="text-xl font-semibold text-gray-800 mt-8 mb-4">
          Main Actions
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Link href="/admin/create-drug-catalog">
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
                <Button variant="outline" className="w-full">
                  Access
                </Button>
              </CardFooter>
            </Card>
          </Link>

          <Link href="/admin/upload-mappings">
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
                  Create relationships between a catalog and the central
                  catalog.
                </CardDescription>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  Access
                </Button>
              </CardFooter>
            </Card>
          </Link>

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
