"use client";

import { MoreVertical, type LucideIcon } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Link, useRouter } from "@/i18n/navigation";
import { cn } from "../lib/utils/tailwindcn.utils";
import { Drawer, DrawerContent, DrawerTitle, DrawerTrigger } from "./drawer";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./table";

export type ResourceColumn<Row> = {
  key: string;
  header: string;
  render: (row: Row) => ReactNode;
};

export type ResourceRowAction<Row> = {
  label: string;
  icon: LucideIcon;
  tone: "edit" | "delete";
  href?: (row: Row) => string;
  onSelect?: (row: Row) => void;
  isDisabled?: (row: Row) => boolean;
};

type ResourceTableProps<Row extends { id: string }> = {
  columns: ResourceColumn<Row>[];
  rows: Row[];
  actions: ResourceRowAction<Row>[];
  actionsMenuLabel: string;
  isLoading: boolean;
  loadingLabel: string;
  emptyLabel: string;
  errorMessage?: string;
};

const ACTION_TONE_CLASSES = {
  edit: "bg-bg-info-fade text-text-info hover:bg-bg-info-fade/70",
  delete: "bg-destructive/10 text-destructive hover:bg-destructive/20",
} as const;

const MOBILE_ACTION_TONE_CLASSES = {
  edit: "text-text-info",
  delete: "text-destructive",
} as const;

function MessageRow({
  colSpan,
  isError,
  children,
}: {
  colSpan: number;
  isError?: boolean;
  children: ReactNode;
}) {
  return (
    <TableRow>
      <TableCell
        colSpan={colSpan}
        className={cn("py-6 text-center text-sm", isError ? "text-destructive" : "text-muted-foreground")}
      >
        {children}
      </TableCell>
    </TableRow>
  );
}

function DesktopAction<Row>({ action, row }: { action: ResourceRowAction<Row>; row: Row }) {
  const Icon = action.icon;
  const className = cn(
    "inline-flex h-6 items-center gap-1 rounded-sm px-2 text-[11px] font-medium transition-colors disabled:pointer-events-none disabled:opacity-50",
    ACTION_TONE_CLASSES[action.tone],
  );

  if (action.href) {
    return (
      <Link href={action.href(row)} className={className}>
        <Icon aria-hidden className="size-3" /> {action.label}
      </Link>
    );
  }

  return (
    <button
      type="button"
      disabled={action.isDisabled?.(row)}
      onClick={() => action.onSelect?.(row)}
      className={className}
    >
      <Icon aria-hidden className="size-3" /> {action.label}
    </button>
  );
}

function MobileActionsDrawer<Row>({
  row,
  actions,
  label,
}: {
  row: Row;
  actions: ResourceRowAction<Row>[];
  label: string;
}) {
  // Navigation
  const router = useRouter();

  // State
  const [isOpen, setIsOpen] = useState(false);

  // Functions
  const handleSelect = (action: ResourceRowAction<Row>) => {
    setIsOpen(false);
    if (action.href) router.push(action.href(row));
    else action.onSelect?.(row);
  };

  return (
    <Drawer open={isOpen} onOpenChange={setIsOpen}>
      <DrawerTrigger
        aria-label={label}
        className="flex size-6 items-center justify-center rounded border text-muted-foreground"
      >
        <MoreVertical aria-hidden className="size-3.5" />
      </DrawerTrigger>
      <DrawerContent>
        <DrawerTitle className="sr-only">{label}</DrawerTitle>
        <ul className="space-y-1 p-4 pt-2">
          {actions.map((action) => (
            <li key={action.label}>
              <button
                type="button"
                disabled={action.isDisabled?.(row)}
                onClick={() => handleSelect(action)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-md px-2 py-3 text-sm font-medium disabled:opacity-50",
                  MOBILE_ACTION_TONE_CLASSES[action.tone],
                )}
              >
                <action.icon aria-hidden className="size-4" /> {action.label}
              </button>
            </li>
          ))}
        </ul>
      </DrawerContent>
    </Drawer>
  );
}

export function ResourceTable<Row extends { id: string }>({
  columns,
  rows,
  actions,
  actionsMenuLabel,
  isLoading,
  loadingLabel,
  emptyLabel,
  errorMessage,
}: ResourceTableProps<Row>) {
  // Variables
  const columnCount = columns.length + 1;
  const isEmpty = !isLoading && !errorMessage && rows.length === 0;

  return (
    <Table>
      <TableHeader>
        <TableRow className="bg-muted/40 hover:bg-muted/40">
          {columns.map((column) => (
            <TableHead key={column.key} className="h-8 text-black font-bold">
              {column.header}
            </TableHead>
          ))}
          <TableHead className="h-8" />
        </TableRow>
      </TableHeader>

      <TableBody>
        {isLoading && <MessageRow colSpan={columnCount}>{loadingLabel}</MessageRow>}
        {errorMessage && (
          <MessageRow colSpan={columnCount} isError>
            {errorMessage}
          </MessageRow>
        )}
        {isEmpty && <MessageRow colSpan={columnCount}>{emptyLabel}</MessageRow>}

        {rows.map((row) => (
          <TableRow key={row.id} className="h-12 border-b transition-colors hover:bg-red-100">
            {columns.map((column) => (
              <TableCell key={column.key} className="text-xs sm:text-sm">
                {column.render(row)}
              </TableCell>
            ))}
            <TableCell className="sm:pe-5">
              <div className="hidden justify-end gap-2 sm:flex">
                {actions.map((action) => (
                  <DesktopAction key={action.label} action={action} row={row} />
                ))}
              </div>
              <div className="flex justify-end sm:hidden">
                <MobileActionsDrawer row={row} actions={actions} label={actionsMenuLabel} />
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}