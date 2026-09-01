import { getReservations } from "@/lib/data-service";
import ReservationCard from "./ReservationCard";
import "@/styles/components/reservations/reservationList.css";

export default async function ReservationList() {
  const reservations = await getReservations();

  if (!reservations || reservations.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-content">
          <svg
            className="empty-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5">
            <path d="M3 6h18M3 12h18M3 18h18" />
            <rect x="2" y="3" width="20" height="18" rx="2" />
          </svg>
          <h2>No reservations found</h2>
          <p>Start planning your next adventure today</p>
        </div>
      </div>
    );
  }

  return (
    <div className="reservation-list">
      <div className="list-header">
        <h2>Your Reservations</h2>
        <span className="reservation-count">{reservations.length} cabins</span>
      </div>
      <ReservationCard reservations={reservations} />
    </div>
  );
}
