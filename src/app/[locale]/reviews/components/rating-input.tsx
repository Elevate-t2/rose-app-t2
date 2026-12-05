"use client";

import { useTranslations } from "next-intl";
import * as React from "react";

import { getFillPercent, MAX_STARS, PartialStar } from "./star-rating";

const STAR_SIZE = "size-7";

type RatingInputProps = {
  value: number;
  onChange: (value: number) => void;
  // id of the error message, so screen readers read it with the group
  errorId?: string;
  invalid?: boolean;
};

// Five native radio buttons (whole stars only) styled as stars.
// Native radios give us for free: one tab stop, arrow keys, and screen reader support.
export function RatingInput({ value, onChange, errorId, invalid }: RatingInputProps) {
  // Translation
  const t = useTranslations("reviews");

  // Unique name so all five radios belong to one group
  const groupName = React.useId();

  // State: the star under the mouse (null when the mouse is away)
  const [previewValue, setPreviewValue] = React.useState<number | null>(null);

  // Variables
  const shownValue = previewValue ?? value;

  return (
    <fieldset
      aria-describedby={errorId}
      className="flex items-center gap-1"
      onMouseLeave={() => setPreviewValue(null)}
    >
      <legend className="sr-only">{t("yourRating")}</legend>

      {Array.from({ length: MAX_STARS }, (_, index) => {
        const starValue = index + 1;

        return (
          <label
            key={starValue}
            className="relative inline-block cursor-pointer rounded-sm has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring"
            onMouseEnter={() => setPreviewValue(starValue)}
          >
            <input
              type="radio"
              name={groupName}
              value={starValue}
              checked={value === starValue}
              aria-invalid={invalid || undefined}
              onChange={() => onChange(starValue)}
              className="sr-only"
            />
            <span className="sr-only">{t("starsLabel", { count: starValue })}</span>
            <PartialStar
              fillPercent={getFillPercent(shownValue, index)}
              sizeClassName={STAR_SIZE}
              outlineClassName="text-bg-warning"
            />
          </label>
        );
      })}
    </fieldset>
  );
}
