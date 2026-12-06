import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Button } from "@/shared/ui/button";
import type { Address } from "@/shared/lib/types/checkout/address";

import { CheckoutAddressList } from "./_components/checkout-address-list";

type CheckoutShippingStepProps = {
  addresses: Address[];
  errorMessage?: string;
};

export async function CheckoutShippingStep({ addresses, errorMessage }: CheckoutShippingStepProps) {
  const t = await getTranslations("checkout.shipping");

  return (
    <section>
      <h1 className="mb-3 text-xl font-semibold text-text-plain">{t("title")}</h1>

      {errorMessage ? (
        <p role="alert" className="py-6 text-center text-sm text-text-danger">
          {errorMessage}
        </p>
      ) : (
        <CheckoutAddressList
          addresses={addresses}
          ariaLabel={t("addressListLabel")}
          emptyMessage={t("emptyAddresses")}
        />
      )}

      <div className="my-4 flex items-center gap-2" aria-hidden="true">
        <span className="h-px flex-1 bg-border" />
        <span className="text-xs font-medium text-text-muted">{t("or")}</span>
        <span className="h-px flex-1 bg-border" />
      </div>

      <div>
        <Button
          type="button"
          variant="primary"
          className="w-full"
          aria-label={t("addAddress")}
          data-address-modal-trigger
        >
          {t("addAddress")}
        </Button>
      </div>

      <div className="mt-8 flex justify-end">
        <Button variant={"destructive"}>
          {t("next")}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Button>
      </div>
    </section>
  );
}
