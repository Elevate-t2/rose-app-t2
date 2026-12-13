"use client";

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  MoreVertical,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { buttonVariants } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { Input } from "@/shared/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/table";
import { Link, useRouter } from "@/i18n/navigation";
import { DeleteCategoryDialog } from "./delete-category-dialog";
import { useCategories } from "./use-category";
import type { Category } from "./types";
import { cn } from "@/shared/lib/utils/tailwindcn.utils";

/** 1 2 3 ... 10  */
function getPages(current: number, total: number): (number | "...")[] {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
  if (current <= 3) return [1, 2, 3, "...", total];
  if (current >= total - 2) return [1, "...", total - 2, total - 1, total];
  return [1, "...", current, "...", total];
}

const pageBtn =
  "flex size-6 items-center justify-center rounded text-xs text-muted-foreground transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40";

const editHref = (c: Category) => `/dashboard/categories/${c.id}/edit`;

export function CategoriesTable() {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [deleting, setDeleting] = useState<Category | null>(null);

  const { data, isLoading, isError, error } = useCategories(page, search);
  const categories: Category[] = data?.payload.data ?? [];
  const totalPages = data?.payload.metadata.totalPages ?? 1;
  return (
    <div className="space-y-4">
      <div className="bg-background rounded-xl p-4 shadow-sm sm:p-6">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold sm:text-lg">All Categories</h2>

          <Link
            href="/dashboard/categories/new"
            className={cn(
              buttonVariants(),
              "text-primary-foreground h-9 bg-red-800 px-3 sm:px-4",
            )}
          >
            <Plus className="size-4" />
            <span className="hidden sm:inline">Add a new category</span>
            <span className="sr-only sm:hidden">Add a new category</span>
          </Link>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="text-muted-foreground pointer-events-none absolute inset-s-3 top-1/2 size-4 -translate-y-1/2" />
          <Input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search..."
            className="h-10 rounded-lg ps-9"
          />
        </div>

        {/* Table */}
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40 hover:bg-muted/40">
              <TableHead className="h-8 text-xs font-semibold">Name</TableHead>
              <TableHead className="h-8 text-xs font-semibold">
                Products
              </TableHead>
              <TableHead className="h-8" />
            </TableRow>
          </TableHeader>

          <TableBody>
            {isLoading && (
              <TableRow>
                <TableCell
                  colSpan={3}
                  className="text-muted-foreground py-6 text-center text-sm"
                >
                  Loading...
                </TableCell>
              </TableRow>
            )}

            {isError && (
              <TableRow>
                <TableCell
                  colSpan={3}
                  className="text-destructive py-6 text-center text-sm"
                >
                  {error.message}
                </TableCell>
              </TableRow>
            )}

            {!isLoading && !isError && categories.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={3}
                  className="text-muted-foreground py-6 text-center text-sm"
                >
                  No categories found
                </TableCell>
              </TableRow>
            )}

            {categories.map((c : Category) => (
              <TableRow
                key={c.id}
                className="h-12 border-b transition-colors hover:bg-red-100"
              >
                <TableCell className="text-xs font-semibold sm:text-sm">
                  {c.title}
                </TableCell>
                <TableCell className="text-xs sm:text-sm">
                  {c._count.products} products
                </TableCell>

                <TableCell>
                  {/* Desktop: Edit + Delete */}
                  <div className="hidden justify-end gap-2 sm:flex">
                    <Link
                      href={editHref(c)}
                      className="inline-flex h-6 items-center gap-1 rounded border border-blue-200 bg-blue-50 px-2 text-[11px] font-medium text-blue-600 transition-colors hover:bg-blue-100"
                    >
                      <Pencil className="size-3" /> Edit
                    </Link>
                    <button
                      type="button"
                      disabled={c.immutable}
                      onClick={() => setDeleting(c)}
                      className="inline-flex h-6 items-center gap-1 rounded border border-red-200 bg-red-50 px-2 text-[11px] font-medium text-red-600 transition-colors hover:bg-red-100 disabled:pointer-events-none disabled:opacity-50"
                    >
                      <Trash2 className="size-3" /> Delete
                    </button>
                  </div>

                  {/* Mobile: kebab menu */}
                  <div className="flex justify-end sm:hidden">
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        aria-label="Actions"
                        className="text-muted-foreground flex size-6 items-center justify-center rounded border"
                      >
                        <MoreVertical className="size-3.5" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="min-w-32">
                        <DropdownMenuItem
                          onClick={() => router.push(editHref(c))}
                          className="gap-2 text-blue-600 focus:text-blue-600"
                        >
                          <Pencil className="size-3.5" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          disabled={c.immutable}
                          onClick={() => setDeleting(c)}
                          className="gap-2 text-red-600 focus:text-red-600"
                        >
                          <Trash2 className="size-3.5" /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <nav
        aria-label="Pagination"
        className="flex items-center justify-center gap-1"
      >
        <button
          className={pageBtn}
          disabled={page === 1}
          onClick={() => setPage(1)}
          aria-label="First page"
        >
          <ChevronsLeft className="size-3.5 rtl:rotate-180" />
        </button>
        <button
          className={pageBtn}
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
          aria-label="Previous page"
        >
          <ChevronLeft className="size-3.5 rtl:rotate-180" />
        </button>

        {getPages(page, totalPages).map((p, i) =>
          p === "..." ? (
            <span
              key={`dots-${i}`}
              className="text-muted-foreground px-1 text-xs"
            >
              ...
            </span>
          ) : (
            <button
              key={p}
              onClick={() => setPage(p)}
              aria-current={p === page ? "page" : undefined}
              className={cn(
                pageBtn,
                p === page &&
                  "bg-primary text-primary-foreground hover:bg-primary font-medium",
              )}
            >
              {p}
            </button>
          ),
        )}

        <button
          className={pageBtn}
          disabled={page === totalPages}
          onClick={() => setPage((p) => p + 1)}
          aria-label="Next page"
        >
          <ChevronRight className="size-3.5 rtl:rotate-180" />
        </button>
        <button
          className={pageBtn}
          disabled={page === totalPages}
          onClick={() => setPage(totalPages)}
          aria-label="Last page"
        >
          <ChevronsRight className="size-3.5 rtl:rotate-180" />
        </button>
      </nav>

      <DeleteCategoryDialog
        category={deleting}
        onClose={() => setDeleting(null)}
      />
    </div>
  );
}
