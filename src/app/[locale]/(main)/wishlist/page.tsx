import { getServerSession } from "next-auth";

import { authOptions } from "@/auth";
import { getWishlistAction } from "@/shared/lib/actions/wishlist/get-wishlist.action";
import { WishlistView } from "./_components/wishlist-view";

export default async function WishlistPage() {
  const session = await getServerSession(authOptions);
  const isAuthenticated = Boolean(session);

  if (!isAuthenticated) {
    return <WishlistView initialIsAuthenticated={false} />;
  }

  const result = await getWishlistAction();

  return (
    <WishlistView
      initialItems={result.success ? result.data : undefined}
      initialIsAuthenticated={true}
    />
  );
}
