import type { ProductsResponse } from "./types";

export async function fetchProductsFromAPI(): Promise<ProductsResponse> {
  const res = await fetch("https://dummyjson.com/products");

  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`);
  }

  return res.json();
}