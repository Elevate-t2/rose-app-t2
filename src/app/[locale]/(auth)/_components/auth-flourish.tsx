import Image from "next/image";

import { cn } from "@/shared/lib/utils/tailwindcn.utils";

interface AuthFlourishProps {
  position: "top" | "bottom";
}

export default function AuthFlourish({ position }: AuthFlourishProps) {
  const isBottom = position === "bottom";

  return (
    <div className="flex justify-center">
      {/* Light Theme */}
      <Image
        src="/images/auth/separator-11.png"
        alt=""
        width={280}
        height={45}
        className={cn("h-auto max-w-full dark:hidden", isBottom && "rotate-180")}
      />

      {/* Dark Theme */}
      <Image
        src="/images/auth/separator-12.png"
        alt=""
        width={280}
        height={45}
        className={cn("hidden h-auto max-w-full dark:block", isBottom && "rotate-180")}
      />
    </div>
  );
}
