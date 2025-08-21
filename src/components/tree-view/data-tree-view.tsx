"use client";

import { TreeView } from "./tree-view";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { twMerge } from "tailwind-merge";

interface TreeItem {
  id: string;
  label: string;
  children?: TreeItem[];
  icon?: React.ReactNode;
  badge?: string | number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  metadata?: Record<string, any>;
}

interface DataTreeViewProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any;
  title?: string;
  description?: React.ReactElement | string;
  className?: string;
}

export function DataTreeView({
  data,
  title,
  description,
  className,
}: DataTreeViewProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [expandAll] = useState(false);
  const [treeItems, setTreeItems] = useState<TreeItem[]>([]);
  const [expandedIds, setExpandedIds] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true); 

  // Convert data object to tree items format
  useEffect(() => {
    const convertToTreeItems = (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      obj: any,
      path = "",
      isRoot = false
    ): TreeItem[] => {
      if (typeof obj !== "object" || obj === null) {
        return [
          {
            id: path,
            label: String(obj),
            metadata: { value: obj },
          },
        ];
      }

      const isArray = Array.isArray(obj);
      const keys = isArray ? Object.keys(obj).map(Number) : Object.keys(obj);

      if (isRoot) {
        // For root level, return an array of top-level items instead of a single root node
        return keys.map((key) => {
          const childPath = `${key}`;
          const childObj = obj[key];

          if (typeof childObj === "object" && childObj !== null) {
            const item = {
              id: childPath,
              label: String(key),
              children: [],
              badge: Array.isArray(childObj)
                ? childObj.length
                : Object.keys(childObj).length,
              metadata: { key },
            } as TreeItem;

            item.children = convertToTreeItems(childObj, childPath).map(
              (child) => ({
                ...child,
                id: `${childPath}.${child.id.split(".").pop() || ""}`,
              })
            );

            return item;
          }

          return {
            id: childPath,
            label: `${key}: ${String(childObj)}`,
            metadata: { key, value: childObj },
          };
        });
      }

      // For non-root levels, process normally
      return keys.map((key) => {
        const childPath = path ? `${path}.${key}` : `${key}`;
        const childObj = obj[key];

        if (typeof childObj === "object" && childObj !== null) {
          const item = {
            id: childPath,
            label: isArray ? `${key}` : String(key),
            children: [],
            badge: Array.isArray(childObj)
              ? childObj.length
              : Object.keys(childObj).length,
            metadata: { key },
          } as TreeItem;

          item.children = convertToTreeItems(childObj, childPath);
          return item;
        }

        return {
          id: childPath,
          label: isArray ? String(childObj) : `${key}: ${String(childObj)}`,
          metadata: { key, value: childObj },
        };
      });
    };

    setIsLoading(true); 
    
    const rootItems = convertToTreeItems(data, "", true);
    setTreeItems(rootItems);

    // Generate expanded IDs for expand all functionality
    if (expandAll) {
      const getAllIds = (items: TreeItem[]): string[] => {
        let ids: string[] = [];
        items.forEach((item) => {
          ids.push(item.id);
          if (item.children) {
            ids = [...ids, ...getAllIds(item.children)];
          }
        });
        return ids;
      };

      setExpandedIds(getAllIds(rootItems));
    } else {
      // Only expand top-level items by default
      setExpandedIds(rootItems.map((item) => item.id));
    }

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 100);

    return () => clearTimeout(timer);
  }, [data, expandAll]);

  // Filter tree items based on search term
  const filterTreeItems = (items: TreeItem[], term: string): TreeItem[] => {
    if (!term.trim()) return items;

    const matchesSearch = (item: TreeItem): boolean => {
      if (item.label.toLowerCase().includes(term.toLowerCase())) {
        return true;
      }

      if (item.children) {
        return item.children.some(matchesSearch);
      }

      return false;
    };

    const filterChildren = (item: TreeItem): TreeItem | null => {
      if (!item.children) {
        return matchesSearch(item) ? item : null;
      }

      const filteredChildren = item.children
        .map(filterChildren)
        .filter((child): child is TreeItem => child !== null);

      if (filteredChildren.length > 0 || matchesSearch(item)) {
        return {
          ...item,
          children: filteredChildren,
        };
      }

      return null;
    };

    return items
      .map(filterChildren)
      .filter((item): item is TreeItem => item !== null);
  };

  const filteredItems = useMemo(() => {
    return filterTreeItems(treeItems, searchTerm);
  }, [treeItems, searchTerm]);

  return (
    <div className={twMerge("border-1 border-slate-300 shadow-none rounded-md pb-2", className)}>

      <div className="flex relative justify-between bg-slate-100 p-3 rounded-t-md">
        <div className="flex flex-col justify-center w-1/2 ml-1">
          {title && <div className="text-md font-semibold text-blue-400">{title}</div>}
          {description && <div>{description}</div>}
        </div>
        <div className="flex w-1/4 relative">
          <Search className="absolute left-2 top-2.5 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Filter by name..."
            className="pl-9 border-1 border-slate-300 bg-white text-sm placeholder:text-xs"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className={cn("overflow-x-auto")}>
        {isLoading ? ( 
          <div className="text-center py-4 text-muted-foreground mt-2">
            Loading data...
          </div>
        ) : filteredItems.length > 0 ? (
          <TreeView
            items={filteredItems}
            defaultExpandedIds={expandedIds}
            className="max-h-[250px] overflow-y-auto pr-2 min-w-fit mt-2"
          />
        ) : (
          <div className="text-center py-8 text-muted-foreground mt-2">
            No results found
          </div>
        )}
      </div>
    </div>
  );
}
