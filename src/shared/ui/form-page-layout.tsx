import type { ReactNode } from "react";
import { PageBreadcrumb } from "./page-breadcrumb";

type FormPageLayoutProps = {
  breadcrumbItems: { label: string; href?: string }[];
  title: string;
  children: ReactNode;
};

export function FormPageLayout({ breadcrumbItems, title, children }: FormPageLayoutProps) {
  return (
    <>
      <PageBreadcrumb items={breadcrumbItems} />
      <div className="space-y-4 p-4 sm:p-6">
        <h1 className="text-xl font-semibold">{title}</h1>
        {children}
      </div>
    </>
  );
}