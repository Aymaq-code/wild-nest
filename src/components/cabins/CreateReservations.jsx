"use client";

import { useCreateReserveCabin } from "@/hooks/useReserveCabin";
import React, { useState } from "react";

export default function CreateReservations({ cabin, selectedRange }) {
  const [guests, setGuests] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");

  const guestOptions = Array.from({ length: cabin.maxGuests }, (_, i) => i + 1);

  const totalPrice = cabin.price * Number(guests || 0);

  const { handleReserveCabin, isPending } = useCreateReserveCabin({
    cabin,
    guests,
    specialRequests,
    totalPrice,
    selectedRange,
  });

  function handleSubmit(e) {
    e.preventDefault();
    handleReserveCabin();
  }

  return (
    <form className="formStyles" onSubmit={handleSubmit}>
      <div className="formStyles-group">
        <label htmlFor="guest-select">How many guests?</label>

        <select
          id="guest-select"
          name="guests"
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          className="formStyles-select">
          <option value="">Select number of guests</option>

          {guestOptions.map((num) => (
            <option key={num} value={num}>
              {num} {num === 1 ? "guest" : "guests"}
            </option>
          ))}
        </select>
      </div>

      <div className="formStyles-group">
        <label htmlFor="special-requests">
          Anything we should know about your stay?
        </label>

        <textarea
          id="special-requests"
          name="specialRequests"
          value={specialRequests}
          onChange={(e) => setSpecialRequests(e.target.value)}
          className="formStyles-textarea"
          placeholder="Any special requests or observations..."
          rows={4}
        />
      </div>

      {guests ? (
        <button disabled={isPending} className="formStyles-button">
          {isPending ? "Reserving..." : "Reserve now"}
        </button>
      ) : (
        <p className="formStyles-guieMsg">
          Please select at least one person to reserve the cabin.
        </p>
      )}
    </form>
  );
}
