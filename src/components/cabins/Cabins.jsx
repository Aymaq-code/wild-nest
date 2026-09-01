"use client";

import { useSearchParams } from "next/navigation";
import CabinsList from "./CabinsList";

export default function Cabins({ cabins }) {
  const searchParams = useSearchParams();
  const filter = searchParams.get("filter") || "all";

  const filteredCabins = cabins.filter((cabin) => {
    switch (filter) {
      case "discount":
        return cabin.discount > 0;
      case "small":
        return cabin.maxGuests >= 2 && cabin.maxGuests <= 4;
      case "large":
        return cabin.maxGuests >= 5;
      case "popular":
        return cabin.popular === true;
      default:
        return true;
    }
  });

  if (filteredCabins.length === 0) {
    return (
      <div className="no-cabins">
        <p>🏕️ No cabins match your filter</p>
        <p className="no-cabins-hint">Try changing your filter criteria</p>
      </div>
    );
  }

  return (
    <div className="cabins">
      <CabinsList cabins={filteredCabins} />
    </div>
  );
}
