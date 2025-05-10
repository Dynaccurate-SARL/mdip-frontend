"use client";

import { TreeView } from "./tree-view";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";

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
  headerClassName?: string;
  contentClassName?: string;
}

export function DataTreeView({
  data,
  title,
  description,
  className,
  headerClassName,
  contentClassName,
}: DataTreeViewProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [expandAll] = useState(false);
  const [treeItems, setTreeItems] = useState<TreeItem[]>([]);
  const [expandedIds, setExpandedIds] = useState<string[]>([]);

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
    <Card className={className}>
      <CardHeader className={headerClassName}>
        <div className="flex items-center justify-between">
          <div>
            {title && <CardTitle>{title}</CardTitle>}
            {description && <CardDescription>{description}</CardDescription>}
          </div>
        </div>
        <div className="relative mt-2">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </CardHeader>
      <CardContent className={cn(contentClassName, "overflow-x-auto")}>
        {filteredItems.length > 0 ? (
          <TreeView
            items={filteredItems}
            defaultExpandedIds={expandedIds}
            className="max-h-[500px] overflow-y-auto pr-2 min-w-fit"
          />
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            No results found
          </div>
        )}
      </CardContent>
    </Card>
  );
}
