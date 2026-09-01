"use client";

import "@/styles/components/reservations/reservationCard.css";

import { formatDateShort } from "@/utils/helpers";
import Image from "next/image";
import { useDeleteReservation } from "@/hooks/useDeleteReservation";
import ReservationEdit from "./ReservationEdit";
import { useState } from "react";

export default function ReservationCardItem({ reserv }) {
  const [isOpen, setIsOpen] = useState(false);

  const { isPending, handleDelete } = useDeleteReservation(reserv.id);

  function handlePopUp() {
    setIsOpen((prev) => !prev);
  }

  return (
    <>
      <div className="reservation-card">
        <div className="card-image">
          <Image
            src={reserv.cabinImg || "/images/cabin-placeholder.jpg"}
            alt={reserv.cabinName}
            fill
            className="cabin-image"
          />

          <span className="cabin-badge">{reserv.cabinName}</span>
        </div>

        <div className="card-content">
          <div className="card-header">
            <div className="created-date">
              <span className="reservation-id">#{reserv.id.slice(0, 8)}</span>

              <div>
                <p>
                  <span>Reservation date</span>
                </p>

                <strong>{formatDateShort(reserv.createdAt)}</strong>
              </div>
            </div>

            <div className="card-actions">
              <button
                onClick={handlePopUp}
                className="btn-edit"
                aria-label="Edit reservation">
                <svg
                  className="action-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />

                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
              </button>

              <button
                onClick={handleDelete}
                className="btn-delete"
                aria-label="Delete reservation"
                disabled={isPending}>
                <svg
                  className="action-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2">
                  <polyline points="3 6 5 6 21 6" />

                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                </svg>
              </button>
            </div>
          </div>

          <div className="reservation-details">
            <div className="detail-item">
              <span>
                {new Date(reserv.startDate).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>

            <div className="detail-item">
              <span>
                {new Date(reserv.endDate).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>

          <div className="card-footer">
            <div className="status-badge">
              <span className={`status-dot ${reserv.status || "confirmed"}`} />

              <span className="status-text">
                {reserv.status
                  ? reserv.status.charAt(0).toUpperCase() +
                    reserv.status.slice(1)
                  : "Confirmed"}
              </span>
            </div>

            <div className="guest-count">
              <span>{reserv.numGuests || 2} guests</span>
            </div>
          </div>
        </div>
      </div>

      {isOpen && <ReservationEdit onClick={handlePopUp} reserv={reserv} />}
    </>
  );
}
