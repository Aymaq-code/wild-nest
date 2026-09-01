"use server";

import { revalidatePath } from "next/cache";
import { auth } from "../auth";
import { RESERVATIONS_API } from "./constants";

export async function updateReservation(id, data) {
  try {
    // 1. Authentication
    const session = await auth();

    if (!session) {
      throw new Error("You must be logged in");
    }

    // 2. Validation - ID
    if (!id) {
      throw new Error("Reservation ID is required");
    }

    // 3. Validation - Dates
    if (!data.startDate || !data.endDate) {
      throw new Error("Start date and end date are required");
    }

    const startDate = new Date(data.startDate);
    const endDate = new Date(data.endDate);

    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
      throw new Error("Invalid date format");
    }

    if (endDate <= startDate) {
      throw new Error("End date must be after start date");
    }

    if (startDate < new Date()) {
      throw new Error("Cannot update to past dates");
    }

    // 4. Validation - Guests
    const numGuests = Number(data.numGuests);
    if (!numGuests || numGuests < 1 || isNaN(numGuests)) {
      throw new Error("Please select at least one guest");
    }

    // 5. Update reservation
    const response = await fetch(`${RESERVATIONS_API}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        startDate: data.startDate,
        endDate: data.endDate,
        numGuests,
        specialRequests: data.specialRequests || "",
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || "Update reservation failed");
    }

    const updatedReservation = await response.json();

    // 6. Revalidate paths
    revalidatePath("/reservations");
    revalidatePath(`/cabins/${updatedReservation.cabinId}`);

    return {
      success: true,
      message: "✅ Reservation updated successfully!",
      reservation: updatedReservation,
    };
  } catch (error) {
    console.error("UPDATE RESERVATION ERROR:", error);
    throw new Error(
      error.message || "Something went wrong while updating reservation",
    );
  }
}
