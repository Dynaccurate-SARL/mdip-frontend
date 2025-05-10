"use client"

import * as React from "react"
import { ChevronRight, FolderIcon, FileIcon } from "lucide-react"
import { cn, isValidUrl } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { motion, AnimatePresence } from "framer-motion"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface TreeItem {
  id: string
  label: string
  children?: TreeItem[]
  icon?: React.ReactNode
  badge?: string | number
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  metadata?: Record<string, any>
}

interface TreeViewProps {
  items: TreeItem[]
  defaultExpandedIds?: string[]
  onNodeSelect?: (item: TreeItem) => void
  className?: string
}

function valueStyle(nodeValue: string) {
  if (isValidUrl(nodeValue))
    return (
      <a
        className="text-blue-500 underline"
        href={nodeValue}
        target="_blank"
        rel="noopener noreferrer"
      >
        {nodeValue}
      </a>
    );
  return nodeValue;
}

export function TreeView({ items, defaultExpandedIds = [], onNodeSelect, className }: TreeViewProps) {
  const [expandedIds, setExpandedIds] = React.useState<Set<string>>(new Set(defaultExpandedIds))

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  return (
    <div className={cn("font-sans text-sm", className)}>
      {items.map((item) => (
        <TreeNode
          key={item.id}
          item={item}
          level={0}
          expandedIds={expandedIds}
          toggleExpand={toggleExpand}
          onNodeSelect={onNodeSelect}
        />
      ))}
    </div>
  )
}

interface TreeNodeProps {
  item: TreeItem
  level: number
  expandedIds: Set<string>
  toggleExpand: (id: string) => void
  onNodeSelect?: (item: TreeItem) => void
}

function TreeNode({ item, level, expandedIds, toggleExpand, onNodeSelect }: TreeNodeProps) {
  const { id, label, children, icon, badge } = item
  const hasChildren = children && children.length > 0
  const isExpanded = expandedIds.has(id)

  const handleClick = () => {
    if (hasChildren) {
      toggleExpand(id)
    }
    if (onNodeSelect) {
      onNodeSelect(item)
    }
  }

  const defaultIcon = hasChildren ? (
    <FolderIcon className="h-3.5 w-3.5 text-amber-500 shrink-0" />
  ) : (
    <FileIcon className="h-3.5 w-3.5 text-blue-500 shrink-0" />
  )

  // Check if the label contains a key-value pair (format: "key: value")
  const hasKeyValue = typeof label === "string" && label.includes(": ")
  let keyPart = null
  let valuePart = label

  if (hasKeyValue) {
    const parts = label.split(": ")
    keyPart = parts[0]
    valuePart = parts.slice(1).join(": ")
  }

  // Determine if the value is long enough to need a tooltip
  const isLongValueAndNoLink = valuePart && valuePart.length > 50 && !isValidUrl(valuePart)

  return (
    <div className="whitespace-nowrap">
      <div
        className={cn(
          "flex items-center py-1 px-2 rounded-md cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors",
          "group",
        )}
        onClick={handleClick}
        style={{ paddingLeft: `${level * 16 + 8}px` }}
      >
        {hasChildren ? (
          <div className="mr-1 text-gray-500">
            <motion.div initial={false} animate={{ rotate: isExpanded ? 90 : 0 }} transition={{ duration: 0.2 }}>
              <ChevronRight className="h-3.5 w-3.5" />
            </motion.div>
          </div>
        ) : (
          <div className="w-4 mr-1" />
        )}

        <motion.div
          className="mr-2"
          animate={{
            scale: [1, 1.1, 1],
            rotate: isExpanded && hasChildren ? [0, 5, 0] : 0,
          }}
          transition={{ duration: 0.3, times: [0, 0.5, 1] }}
        >
          {icon || defaultIcon}
        </motion.div>

        {hasKeyValue ? (
          <div className="flex items-center">
            <span className="font-light text-gray-600 dark:text-gray-400">{keyPart}:</span>
            {isLongValueAndNoLink ? (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span className="ml-1 font-medium">{valuePart}</span>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="max-w-md break-words">{valuePart}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            ) : (
              <span className="ml-1 font-medium">{valueStyle(valuePart)}</span>
            )}
          </div>
        ) : (
          <span className="font-medium">{label}</span>
        )}

        {badge && (
          <Badge variant="outline" className="ml-2 text-xs">
            {badge}
          </Badge>
        )}
      </div>

      <AnimatePresence initial={false}>
        {hasChildren && isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{ overflow: "hidden" }}
            className="ml-2 pl-3 border-l border-gray-200 dark:border-gray-700"
          >
            {children.map((child) => (
              <motion.div
                key={child.id}
                initial={{ opacity: 0, x: -5 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: 0.1 }}
              >
                <TreeNode
                  item={child}
                  level={level + 1}
                  expandedIds={expandedIds}
                  toggleExpand={toggleExpand}
                  onNodeSelect={onNodeSelect}
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
