import { AccountSettingsLayout } from "@/features/account-settings/components/account-settings-layout";
import type { ReactNode } from "react";

export default function Layout({
  children,
}: {
  children: ReactNode;
}) {
  return <AccountSettingsLayout>{children}</AccountSettingsLayout>; }