import { getServerSession } from "next-auth";
import { setRequestLocale } from "next-intl/server";

import { authOptions } from "@/auth";
import { redirect } from "@/i18n/navigation";
import LoginForm from "./_components/login-form";

export default async function LoginPage({ params }: PageProps<"/[locale]/login">) {
  const { locale } = await params;
  setRequestLocale(locale);

  const session = await getServerSession(authOptions);
  if (session) {
    redirect({ href: "/", locale });
  }

  return <LoginForm />;
}
