"use client";

import { useRouter, useSearchParams } from "next/navigation";
import "@/styles/ui/filter.css";

export default function Filter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentFilter = searchParams.get("filter") || "all";

  const filters = [
    { label: "All Cabins", value: "all" },
    { label: "With Discount", value: "discount" },
    { label: "2-4 Guests", value: "small" },
    { label: "5+ Guests", value: "large" },
    { label: "Most Popular", value: "popular" },
  ];

  const handleFilter = (filterValue) => {
    const params = new URLSearchParams(searchParams);

    if (filterValue === "all") {
      params.delete("filter");
    } else {
      params.set("filter", filterValue);
    }

    router.push(`/cabins?${params.toString()}`);
  };

  return (
    <div className="filter-container">
      <div className="filter-wrapper">
        <span className="filter-label">Filter by:</span>
        <div className="filter-buttons">
          {filters.map((filter) => (
            <button
              key={filter.value}
              className={`filter-btn ${currentFilter === filter.value ? "active" : ""}`}
              onClick={() => handleFilter(filter.value)}
              aria-pressed={currentFilter === filter.value}>
              {filter.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
