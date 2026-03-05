
import { useEffect, useMemo } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchProducts, setSearch } from "../features/products/productSlice";
import SearchBar from "../components/searchBar";
import ProductCard from "../components/productCard";

export default function ProductsPage() {
  const dispatch = useAppDispatch();
  const { items, status, error, search } = useAppSelector((s) => s.products);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter((p) => p.title.toLowerCase().includes(q));
  }, [items, search]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-6xl p-4">
        <h1 className="text-2xl font-bold">Product List</h1>

        <div className="mt-4">
          <SearchBar value={search} onChange={(v) => dispatch(setSearch(v))} />
        </div>

        {/* Loading */}
        {status === "loading" && (
          <div className="mt-6 rounded-xl bg-white p-4">Loading...</div>
        )}

        {/* Error */}
        {status === "failed" && (
          <div className="mt-6 rounded-xl bg-red-50 p-4 text-red-700">
            Error: {error}
          </div>
        )}

        {/* Success */}
        {status === "succeeded" && (
          <>
            {/* Empty state */}
            {filtered.length === 0 ? (
              <div className="mt-6 rounded-xl bg-white p-4">
                No products found.
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {filtered.map((p) => (
                  <ProductCard key={p.id} {...p} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}