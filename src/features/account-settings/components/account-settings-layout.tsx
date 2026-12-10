import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import { AccountSidebar } from "./account-sidebar";

interface Props {
  children: ReactNode;
}

export async function AccountSettingsLayout({ children }: Props) {
  const t = await getTranslations("account");

  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-6 text-text-plain sm:px-6 sm:py-8">
      <h1 className="mb-6 text-2xl font-semibold tracking-tight sm:text-3xl">{t("title")}</h1>

      <div className="grid gap-5 md:grid-cols-[180px_minmax(0,1fr)] md:items-stretch">
        <AccountSidebar />
        <main className="min-w-0 px-0 py-1 sm:px-3">{children}</main>
      </div>
    </section>
  );
}
