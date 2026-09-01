"use client";

import "@/styles/components/reservations/reservationEdit.css";

import { formatDateForInput } from "@/utils/helpers";
import { useHandleSubmit } from "@/hooks/useHandleSubmit";

export default function ReservationEditForm({ onClick, reserv }) {
  const { handleSubmit, isPending, error } = useHandleSubmit({
    reservation: reserv,
    onClose: onClick,
  });

  return (
    <div className="reservation-Edit liquid-glass-card">
      <div className="form-header">
        <h3>Edit Your Reservation</h3>

        <button
          type="button"
          className="close-btn"
          onClick={onClick}
          disabled={isPending}>
          ×
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="numGuests">Number of Guests</label>

          <select
            id="numGuests"
            name="numGuests"
            className="form-select"
            defaultValue={reserv?.numGuests || ""}
            disabled={isPending}>
            <option value="">Select number of guests</option>
            <option value="1">1 Guest</option>
            <option value="2">2 Guests</option>
            <option value="3">3 Guests</option>
            <option value="4">4 Guests</option>
            <option value="5">5+ Guests</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="specialRequests">Special Requests</label>

          <textarea
            id="specialRequests"
            name="specialRequests"
            className="form-textarea"
            placeholder="Add any special requests or notes..."
            rows="4"
            defaultValue={reserv?.specialRequests || ""}
            disabled={isPending}
          />
        </div>

        <div className="form-group">
          <label>Start Date & End Date</label>

          <div className="date-group">
            <input
              type="date"
              name="startDate"
              className="form-input"
              defaultValue={formatDateForInput(reserv?.startDate)}
              disabled={isPending}
            />

            <span className="date-separator">—</span>

            <input
              type="date"
              name="endDate"
              className="form-input"
              defaultValue={formatDateForInput(reserv?.endDate)}
              disabled={isPending}
            />
          </div>
        </div>

        {error && <p className="form-error">{error}</p>}

        <div className="form-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onClick}
            disabled={isPending}>
            Cancel
          </button>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={isPending}>
            {isPending ? "Updating..." : "Update Reservation"}
          </button>
        </div>
      </form>
    </div>
  );
}
