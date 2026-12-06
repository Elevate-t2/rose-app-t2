import { getTranslations } from "next-intl/server";

import { redirect } from "@/i18n/navigation";
import { getAddressesAction } from "@/shared/lib/actions/checkout/get-addresses.action";
import type { Address } from "@/shared/lib/types/checkout/address";

import { CheckoutStateProvider } from "./_components/checkout-state-provider";
import { CheckoutStepper } from "./_components/checkout-stepper";
import { CheckoutShippingStep } from "./shipping-step";

export default async function CheckoutPage({ params }: PageProps<"/[locale]/checkout">) {
  const { locale } = await params;
  const result = await getAddressesAction();
  let addresses: Address[] = [];
  let errorMessage: string | undefined;

  if (!result.ok && result.code === "unauthenticated") {
    redirect({ href: "/login", locale });
  }

  if (!result.ok) {
    const t = await getTranslations("checkout.shipping");
    errorMessage = t("loadError");
  } else {
    addresses = result.data;
  }

  const initialSelectedAddress =
    addresses.find((address) => address.isPrimary) ?? addresses[0] ?? null;

  return (
    <CheckoutStateProvider initialSelectedAddress={initialSelectedAddress}>
      <main className="container px-4 py-8 md:py-10">
        <div className=" m-2 p-2 max-w-3xl">
          <div className="mb-6">
            <CheckoutStepper activeStep={1} />
          </div>
          <CheckoutShippingStep addresses={addresses} errorMessage={errorMessage} />
        </div>
      </main>
    </CheckoutStateProvider>
  );
}
