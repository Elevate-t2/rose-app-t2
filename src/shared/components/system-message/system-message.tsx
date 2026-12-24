"use client";

import Image from "next/image";
import type { ImageProps } from "next/image";
import type { ReactNode } from "react";

import { cn } from "@/shared/lib/utils/tailwindcn.utils";

interface SystemMessageProps {
  title: string;
  description: string;
  titleId: string;
  image: Pick<ImageProps, "src" | "alt" | "width" | "height">;
  action?: ReactNode;
  as?: "main" | "div";
  sectionClassName?: string;
  imageWrapperClassName?: string;
  actionClassName?: string;
}

const ROOT_CLASS_NAME = "flex items-center justify-center bg-bg-plain px-4 py-12";
const SECTION_CLASS_NAME = "flex w-full max-w-2xl flex-col items-center text-center";

export function SystemMessage({
  title,
  description,
  titleId,
  image,
  action,
  as: RootElement = "main",
  sectionClassName,
  imageWrapperClassName,
  actionClassName,
}: SystemMessageProps) {
  const imageElement = (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      className="object-contain"
    />
  );

  return (
    <RootElement
      className={cn(ROOT_CLASS_NAME, RootElement === "main" ? "min-h-screen" : "min-h-full")}
    >
      <section
        aria-labelledby={titleId}
        className={cn(SECTION_CLASS_NAME, sectionClassName)}
      >
        {imageWrapperClassName ? (
          <div className={imageWrapperClassName}>{imageElement}</div>
        ) : (
          imageElement
        )}
        <h1 className="text-xl font-semibold text-text-plain sm:text-2xl" id={titleId}>
          {title}
        </h1>
        <p className="mt-2 max-w-md text-xs leading-5 text-text-muted sm:text-sm">
          {description}
        </p>
        <div
          aria-hidden="true"
          className="mt-3 mb-5 w-full max-w-sm border-t border-border-subtle"
        />
        {action && (actionClassName ? <div className={actionClassName}>{action}</div> : action)}
      </section>
    </RootElement>
  );
}
