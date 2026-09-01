"use server";

import { auth } from "../auth";
import { RESERVATIONS_API } from "./constants";

export async function deleteReservation(reservationId) {
  try {
    // 1. Authentication
    const session = await auth();

    if (!session) {
      return {
        success: false,
        message: "Please log in first",
      };
    }

    // 2. Validate reservation ID
    if (!reservationId) {
      return {
        success: false,
        message: "Reservation ID is required",
      };
    }

    // 3. Get reservation first (for authorization)
    const reservationResponse = await fetch(
      `${RESERVATIONS_API}/${reservationId}`,
      {
        cache: "no-store",
      },
    );

    if (!reservationResponse.ok) {
      return {
        success: false,
        message: "Reservation not found",
      };
    }

    // IMPORTANT
    if (!reservationResponse.ok) {
      throw new Error("Reservation not found");
    }

    const reservation = await reservationResponse.json();

    // 4. Authorization - Check if user owns this reservation
    if (reservation.guestId !== session.user.id) {
      return {
        success: false,
        message: "You are not authorized to delete this reservation",
      };
    }

    // 5. Delete reservation
    const response = await fetch(`${RESERVATIONS_API}/${reservationId}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Failed to delete reservation");
    }

    return {
      success: true,
      message: "Reservation deleted successfully",
    };
  } catch (error) {
    console.error("DELETE RESERVATION ERROR:", error);

    return {
      success: false,
      message: error instanceof Error ? error.message : "Something went wrong",
    };
  }
}
