"use client";

import "@/styles/components/reservations/reservationEdit.css";
import ReservationEditForm from "./ReservationEditForm";

export default function ReservationEdit({ onClick, reserv }) {
  return (
    <div className="reservation-edit-overlay">
      <ReservationEditForm onClick={onClick} reserv={reserv} />
    </div>
  );
}
