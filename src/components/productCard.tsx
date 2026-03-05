import type { Product } from "../features/products/types";

export default function ProductCard({ title, price, thumbnail }: Product) {
  return (
    <div className="rounded-2xl border bg-white p-4 shadow-sm">
      {thumbnail ? (
        <img
          src={thumbnail}
          alt={title}
          className="h-40 w-full rounded-xl object-cover"
          loading="lazy"
        />
      ) : (
        <div className="h-40 w-full rounded-xl bg-gray-100" />
      )}

      <div className="mt-3">
        <h3 className="text-base font-semibold">{title}</h3>
        <p className="mt-1 text-sm text-gray-600">${price}</p>
      </div>
    </div>
  );
}