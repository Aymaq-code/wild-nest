import Cabins from "@/components/cabins/Cabins";
import CabinsHead from "@/components/cabins/CabinsHead";
import MiniSpinner from "@/components/ui/MiniSpinner";
import { metadata } from "@/config/cabinsMetadata";
import { getCabins } from "@/lib/data-service";
import { Suspense } from "react";
import "@/styles/cabins/cabins.css";
import Filter from "@/components/ui/Filter";
export { metadata };

export default async function CabinsPage() {
  const cabins = await getCabins();

  return (
    <>
      <section className="cabins-page container">
        <CabinsHead />
        <Filter />
        <Suspense fallback={<MiniSpinner />}>
          <Cabins cabins={cabins} />
        </Suspense>
      </section>
    </>
  );
}
