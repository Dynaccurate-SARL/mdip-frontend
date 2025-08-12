import { ReadonlyRequestCookies } from "next/dist/server/web/spec-extension/adapters/request-cookies";
import { authApi } from "./api";

export interface CentralCatalogStats {
  central_catalog: {
    status: "created" | "processing" | "completed" | null;
  };
}

interface AdminStats extends CentralCatalogStats {
  total_catalogs: {
    total: number | null;
  };
  total_mappins: {
    total: number | null;
  };
}

async function stats(cookies: ReadonlyRequestCookies) {
  const response = await authApi<AdminStats>(
    "/admin/stats?kind=all",
    undefined,
    cookies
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

async function centralCatalogStats() {
  const response = await authApi<CentralCatalogStats>(
    "/admin/stats?kind=all",
    undefined
  );
  if (!response.ok)
    return { central_catalog: { status: null } } as CentralCatalogStats;
  const data = await response.json();
  return data;
}

export const DashboardService = { stats, centralCatalogStats };
