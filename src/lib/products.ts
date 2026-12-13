import { getCollection } from "astro:content";
import type { PRODUCT_STATUSES } from "@consts";

export async function getProducts(status?: (typeof PRODUCT_STATUSES)[number]) {
  const products = await getCollection("products", ({ data }) =>
    !data.draft && (!status || data.status === status)
  );

  return products.sort((a, b) =>
    b.data.date.valueOf() - a.data.date.valueOf() ||
    a.data.title.localeCompare(b.data.title)
  );
}
