import { CABINS_API, RESERVATIONS_API } from "./actions/constants";
import { auth } from "./auth";

// ---------- Get all cabins ----------
export async function getCabins() {
  try {
    const res = await fetch(CABINS_API, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      throw new Error("Failed to fetch cabins");
    }

    const cabins = await res.json();

    return cabins;
  } catch (error) {
    throw new Error("Failed to fetch cabin data!");
  }
}

// ---------- Get single cabin by ID ----------
export async function getCabin(cabinId) {
  try {
    if (!cabinId) {
      throw new Error("Cabin ID is required");
    }

    const res = await fetch(`${CABINS_API}/${cabinId}`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) {
      throw new Error("Failed to fetch cabins");
    }

    const cabin = await res.json();
    return cabin;
  } catch (error) {
    throw new Error(`Failed to fetch cabin data! ${cabinId}`);
  }
}

export async function getReservations() {
  try {
    const session = await auth();

    if (!session) {
      throw new Error("You must be logged in to view reservations");
    }

    const res = await fetch(RESERVATIONS_API, {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch reservations");
    }

    const reservations = await res.json();

    const userReservations = reservations.filter(
      (reservation) => reservation.guestId === session.user.id,
    );

    return userReservations;
  } catch (error) {
    throw new Error(error.message || "Failed to fetch reservations!");
  }
}

// ---------- Get single reservation by ID ----------
export async function getReservation(reservationId) {
  try {
    const session = await auth();

    if (!session) {
      throw new Error("You must be logged in");
    }

    if (!reservationId) {
      throw new Error("Reservation ID is required");
    }

    const reservation = await fetchData(
      `${RESERVATIONS_API}/${reservationId}`,
      {
        cache: "no-store",
      },
    );

    if (reservation.guestId !== session.user.id) {
      throw new Error("You are not authorized to view this reservation");
    }

    return reservation;
  } catch (error) {
    console.error(`Error fetching reservation ${reservationId}:`, error);
    throw new Error(error.message || "Failed to fetch reservation!");
  }
}
