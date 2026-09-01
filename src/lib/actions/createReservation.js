"use server";

import { revalidatePath } from "next/cache";
import { auth } from "../auth";
import { getCabin } from "../data-service";
import { RESERVATIONS_API } from "./constants";

export async function createReservation(data) {
  try {
    // 1. Authentication
    const session = await auth();

    if (!session) {
      return {
        success: false,
        message: "Please log in first",
      };
    }

    // 2. Validation - Cabin ID
    const cabinId = Number(data.cabinId);
    if (!cabinId || isNaN(cabinId)) {
      return {
        success: false,
        message: "Invalid cabin ID",
      };
    }

    // 3. Validation - Dates
    if (!data.startDate || !data.endDate) {
      return {
        success: false,
        message: "Please select check-in and check-out dates",
      };
    }

    const startDate = new Date(data.startDate);
    const endDate = new Date(data.endDate);

    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
      return {
        success: false,
        message: "Invalid date format",
      };
    }

    if (endDate <= startDate) {
      return {
        success: false,
        message: "Check-out date must be after check-in date",
      };
    }

    if (startDate < new Date()) {
      return {
        success: false,
        message: "Cannot book dates in the past",
      };
    }

    // 4. Validation - Guests
    const guests = Number(data.guests);
    if (!guests || guests < 1 || isNaN(guests)) {
      return {
        success: false,
        message: "Please select at least one guest",
      };
    }

    // 5. Get cabin from server
    const cabin = await getCabin(cabinId);

    if (!cabin) {
      return {
        success: false,
        message: "Cabin not found",
      };
    }

    if (guests > cabin.maxGuests) {
      return {
        success: false,
        message: `This cabin allows maximum ${cabin.maxGuests} guests`,
      };
    }

    // 6. Calculate price on the server (security)
    const nights = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
    const discountedPrice = cabin.price - (cabin.price * cabin.discount) / 100;
    const totalPrice = discountedPrice * nights;

    // 7. Create reservation object
    const reservation = {
      createdAt: new Date().toISOString(),
      name: session.user.name,
      avatar: session.user.image,
      guestId: session.user.id,
      cabinId,
      cabinName: cabin.name,
      cabinImg: cabin.image,
      startDate: data.startDate,
      endDate: data.endDate,
      numGuests: guests,
      specialRequests: data.specialRequests || "",
      totalPrice,
      nights,
      status: "pending",
    };

    // 8. Send to API
    const response = await fetch(RESERVATIONS_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(reservation),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || "Failed to create reservation");
    }

    const newReservation = await response.json();

    // 9. Revalidate paths
    revalidatePath("/reservations");
    revalidatePath(`/cabins/${cabinId}`);

    return {
      success: true,
      message: "Your cabin has been reserved successfully!",
      reservation: newReservation,
    };
  } catch (error) {
    console.error("CREATE RESERVATION ERROR:", error);

    return {
      success: false,
      message: error.message || "Something went wrong. Please try again.",
    };
  }
}
