import { useTranslations } from "next-intl";
import Image from "next/image";

import { LOGO } from "@/../public/assets";
import { Link } from "@/i18n/navigation";

import { LocaleSwitcher } from "@/shared/components/switchers/locale-switcher";
import { CartButton } from "./cart-button";
import { LoginButton } from "./login-button";
import { Navbar } from "./nav";
import { NotificationDropdown as NotificationButton } from "./notifications";
import { SearchBar } from "./search-bar";
import { WishlistButton } from "./wishlist-button";

export function Header() {
  const t = useTranslations("header");

  return (
    <>
      {/* Top Bar: stays pinned; the nav below scrolls away on mobile */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-bg-plain">
        <div className="container mx-auto px-4 py-1 xl:px-0">
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-2 py-2 md:h-20 md:flex-nowrap md:justify-start md:gap-x-4 md:py-0">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <Image
                src={LOGO}
                alt={t("logoAlt")}
                width={85}
                height={80}
                className="h-12 w-auto md:h-20"
                priority
              />
            </Link>

            {/* Search Bar (full-width second row on mobile) */}
            <SearchBar />

            {/* Actions */}
            <div className="flex items-center md:divide-x md:divide-border rtl:md:divide-x-reverse">
              <div className="md:py-1.5">
                <LoginButton />
              </div>

              <div className="flex items-center md:gap-2.5 md:px-4 md:py-1.5">
                <WishlistButton />
                <CartButton />
                <NotificationButton />
              </div>

              {/* Locale Switcher */}
              <div>
                <LocaleSwitcher />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Menu (sticks under the top bar from md up) */}
      <Navbar />
    </>
  );
}
