import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import "@/styles/reservations/reservations.css";
import ReservationList from "@/components/reservations.js/ReservationList";
import { Suspense } from "react";
import MiniSpinner from "@/components/ui/MiniSpinner";
import { metadata } from "@/config/reservationsMetadata";

export { metadata };

export default async function ReservationsPage() {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  return (
    <section className="reservations-page">
      <div className="reservations-header">
        <h1>Welcome back, {session.user.name}</h1>
        <p>Manage your cabin reservations and plan your next adventure.</p>
      </div>

      <Suspense fallback={<MiniSpinner />}>
        <ReservationList />
      </Suspense>
    </section>
  );
}
