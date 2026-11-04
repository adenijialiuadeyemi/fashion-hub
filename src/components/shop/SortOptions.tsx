"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function SortOptions() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const sort = searchParams.get("sort") ?? "newest";

  const handleSortChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    params.set("sort", value);

    router.replace(`/shop?${params.toString()}`);
  };

  return (
    <div className="flex items-center justify-between text-base sm:text-2xl">
      <h2 className="font-semibold text-primary">Shop</h2>

      <select
        value={sort}
        onChange={(e) => handleSortChange(e.target.value)}
        className="border border-border p-3 text-sm"
      >
        <option value="low-high">Sort By: Price (Low to High)</option>
        <option value="high-low">Sort By: Price (High to Low)</option>
        <option value="newest">Sort By: Newest</option>
        <option value="oldest">Sort By: Oldest</option>
      </select>
    </div>
  );
}