import CabinsCard from "./CabinsCard";
export default function CabinsList({ cabins }) {
  return (
    <ul className="cabins_list">
      <CabinsCard cabins={cabins} />
    </ul>
  );
}
