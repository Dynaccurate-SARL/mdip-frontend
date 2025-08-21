import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogService } from "@/services/catalogs";
import { CatalogDrugTable } from "./catalog-drug-table";
import { CatalogTransactions } from "./catalog-transactions";
import { Separator } from "@/components/ui/separator";
import Flag from "react-world-flags";
import { cookies } from "next/headers";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ catalogId: string }>;
}): Promise<Metadata> {
  const { catalogId } = await params;
  const serverCookies = await cookies() 
  const catalog = await CatalogService.getById(catalogId, serverCookies);

  if (!catalog) {
    return {
      title: "Catalog not Found | MDIP",
    };
  }

  return {
    title: `${catalog.name} - v${catalog.version} | MDIP`,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ catalogId: string }>;
}) {
  const { catalogId } = await params;
  const serverCookies = await cookies() 
  const catalog = await CatalogService.getById(catalogId, serverCookies);
  if (!catalog) return notFound();

  return (
    <div className="container mx-auto space-y-8">
      <div className="space-y-1">
        <div className="flex items-center gap-3">
          <Flag
            code={catalog.country === "UK" ? "GB" : catalog.country}
            alt={`${catalog.name} Flag`}
            width={60}
            height={30}
            className="h-8 w-auto rounded-xs"
          />
          <h1 className="text-3xl font-bold text-indigo-500">{catalog.name}</h1>
          <span className="rounded-md bg-muted px-2 py-1 text-md font-medium border">
            v{catalog.version}
          </span>
        </div>
        {catalog.notes && (
          <p className="list-inside list-disc text-base">
            <span className="font-medium text-lg">Notes:</span> {catalog.notes}
          </p>
        )}
      </div>
      <Separator />
      <CatalogDrugTable catalogId={catalogId} />
      <Separator />
      <CatalogTransactions catalogId={catalogId} />
    </div>
  );
}
