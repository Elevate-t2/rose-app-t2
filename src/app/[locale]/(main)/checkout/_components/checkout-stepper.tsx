import { useTranslations } from "next-intl";

type CheckoutStepperProps = {
  activeStep: 1 | 2;
};

export function CheckoutStepper({ activeStep }: CheckoutStepperProps) {
  const t = useTranslations("checkout.shipping");
  const isShippingActive = activeStep === 1;
  const isPaymentActive = activeStep === 2;

  return (
    <nav aria-label={t("stepsLabel")}>
      <ol className="relative grid grid-cols-2 items-center">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 bg-border"
        />
        <span
          aria-hidden="true"
          className={`absolute inset-s-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-bg-danger ${getProgressWidthClassName(activeStep)}`}
        />
        <li className="relative flex justify-center">
          <span
            aria-current={isShippingActive ? "step" : undefined}
            className={getStepClassName(isShippingActive)}
          >
            1
          </span>
          <span className="sr-only">{t("shippingStep")}</span>
        </li>
        <li className="flex justify-center">
          <span
            aria-current={isPaymentActive ? "step" : undefined}
            className={getStepClassName(isPaymentActive)}
          >
            2
          </span>
          <span className="sr-only">{t("paymentStep")}</span>
        </li>
      </ol>
    </nav>
  );
}

function getStepClassName(isActive: boolean): string {
  return isActive
    ? "relative z-10 grid size-6 place-items-center rounded-full bg-bg-danger text-xs text-text-inverse"
    : "relative z-10 grid size-5 place-items-center rounded-full bg-bg-soft text-xs text-text-muted";
}

function getProgressWidthClassName(activeStep: 1 | 2): string {
  return activeStep === 1 ? "w-1/4" : "w-3/4";
}
