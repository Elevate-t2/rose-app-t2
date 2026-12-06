"use server";

import { authorizedFetch } from "@/app/[locale]/account/lib/server/authorized-fetch";
import type { FetchResult } from "@/app/[locale]/account/lib/types/account";
import { CHECKOUT_ENDPOINTS } from "@/shared/lib/apis/checkout/checkout.endpoint";
import type { Address } from "@/shared/lib/types/checkout/address";

const API_URL = process.env.API_URL;

type AddressesPayload = { addresses: Address[] };

export async function getAddressesAction(): Promise<FetchResult<Address[]>> {
  if (!API_URL) return { ok: false, code: "notConfigured" };

  const result = await authorizedFetch<AddressesPayload>(
    CHECKOUT_ENDPOINTS.GET_ADDRESSES
  );

  if (!result.ok) return { ok: false, code: result.code };

  return { ok: true, data: result.data.addresses };
}
