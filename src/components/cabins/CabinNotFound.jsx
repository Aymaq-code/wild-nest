import Link from "next/link";
import "@/styles/components/cabins/cabinNotFound.css";
export default function CabinNotFound() {
  return (
    <>
      <section className="cabinNotFound container">
        <div className="cabinNotFound-content">
          <h1>🏕️ Cabin Not Found</h1>
          <p>
            The cabin you are looking for does not exist or is no longer
            available.
          </p>
          <Link href="/cabins" className="btn-back">
            ← Browse All Cabins
          </Link>
        </div>
      </section>
    </>
  );
}
