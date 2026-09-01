import ReservationCardItem from "@/components/reservations.js/ReservationCardItem";

export default function ReservationCard({ reservations }) {
  return (
    <ul className="cards-grid">
      {reservations.map((reserv) => (
        <ReservationCardItem key={reserv.id} reserv={reserv} />
      ))}
    </ul>
  );
}
