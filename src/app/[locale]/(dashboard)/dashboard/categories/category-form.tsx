// src/features/categories/category-form.tsx
"use client";

import { useMemo } from "react";
import { ImageIcon, Upload } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "@/i18n/navigation";
import { Category } from "./types";
import { useUpdateCategory ,useCreateCategory} from "./use-category";
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";
import { Label } from "@/shared/ui/label";
const makeSchema = (isEdit: boolean) =>
  z.object({
    title: z.string().min(2, "Name is required"),
    image: z
      .custom<FileList>()
      .optional()
      .refine((f) => isEdit || (!!f && f.length > 0), "Category image is required"),
  });

type Values = z.infer<ReturnType<typeof makeSchema>>;

export function CategoryForm({ category }: { category?: Category }) {
  const router = useRouter();
  const isEdit = !!category;
const goBack = () => {
  router.push("/dashboard/categories");
  router.refresh();
};
  const create = useCreateCategory(goBack);
  const update = useUpdateCategory(goBack);
  const pending = create.isPending || update.isPending;

  const schema = useMemo(() => makeSchema(isEdit), [isEdit]);
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { title: category?.title ?? "" },
  });
  const { errors } = form.formState;

 const onSubmit = (v: Values) => {
  if (category) {
    update.mutate({ id: category.id, data: { title: v.title } });
    return;
  }

  const fd = new FormData();
  fd.append("title", v.title);
  const file = v.image?.[0];
  if (file) fd.append("image", file);
  create.mutate(fd);
};

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="rounded-xl bg-background p-4 shadow-sm sm:p-5"
    >
      <div className="flex min-h-88 w-full flex-col gap-4 lg:min-h-72 lg:w-[70%]">
        {/* Name */}
        <div className="space-y-2">
          <Label htmlFor="title" className="text-xs font-medium">
            Name <span className="text-destructive">*</span>
          </Label>
          <Input
            id="title"
            placeholder="Enter category name"
            className="h-10 text-xs placeholder:text-xs"
            {...form.register("title")}
          />
          {errors.title && (
            <p className="text-[11px] text-destructive">{errors.title.message}</p>
          )}
        </div>

        {/* Edit: View category image */}
        {isEdit && category?.image && (
          <div className="flex justify-end">
            <a
              href={category.image}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-7 items-center gap-1.5 rounded-md border border-blue-200 bg-blue-50/40 px-2.5 text-[11px] font-medium text-blue-600 transition-colors hover:bg-blue-50"
            >
              <ImageIcon className="size-3" />
              View category image
            </a>
          </div>
        )}

        {/* Add: Upload */}
        {!isEdit && (
          <div className="space-y-2">
            <Label className="text-xs font-medium">
              Category image <span className="text-destructive">*</span>
            </Label>

            <Controller
              control={form.control}
              name="image"
              render={({ field: { onChange, ref, name } }) => {
                const fileName = form.watch("image")?.[0]?.name;

                return (
                  <label
                    htmlFor="category-image"
                    className="flex h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-md border bg-background px-3 text-xs text-muted-foreground transition-colors hover:bg-red-50/40"
                  >
                    <span className="truncate">{fileName ?? ""}</span>

                    <span className="inline-flex shrink-0 items-center gap-1.5 font-medium text-red-400">
                      <Upload className="size-3.5" />
                      Upload file
                    </span>

                    <input
                      id="category-image"
                      ref={ref}
                      name={name}
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => onChange(e.target.files)}
                    />
                  </label>
                );
              }}
            />

            {errors.image && (
              <p className="text-[11px] text-destructive">{errors.image.message}</p>
            )}
          </div>
        )}

        <Button
          type="submit"
          disabled={pending}
          className="mt-auto h-10 w-full bg-red-800 text-xs font-medium text-primary-foreground hover:bg-red-900"
        >
          {pending ? "Saving..." : isEdit ? "Update Category" : "Add Category"}
        </Button>
      </div>
    </form>
  );
}