"use client";

import { useState } from "react";
import { useEditReservation } from "./useEditReservation";

export function useHandleSubmit({ reservation, onSuccess, onClose }) {
  const [error, setError] = useState("");
  const { isPending, handleUpdate } = useEditReservation();

  function validateFormData(formData) {
    const startDate = formData.get("startDate");
    const endDate = formData.get("endDate");
    const numGuests = formData.get("numGuests");
    const specialRequests = formData.get("specialRequests");

    // Validation
    if (!startDate || !endDate) {
      return {
        isValid: false,
        error: "Please select both start and end dates.",
        data: null,
      };
    }

    if (new Date(endDate) <= new Date(startDate)) {
      return {
        isValid: false,
        error: "End date must be after start date.",
        data: null,
      };
    }

    if (!numGuests) {
      return {
        isValid: false,
        error: "Please select the number of guests.",
        data: null,
      };
    }

    return {
      isValid: true,
      error: null,
      data: {
        startDate,
        endDate,
        numGuests: Number(numGuests),
        specialRequests: specialRequests || "",
      },
    };
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const formData = new FormData(e.currentTarget);
    const validation = validateFormData(formData);

    if (!validation.isValid) {
      setError(validation.error);
      return;
    }

    handleUpdate(
      reservation.id,
      validation.data,
      // Success
      () => {
        if (onSuccess) onSuccess();
        if (onClose) onClose();
      },
      // Error
      (message) => {
        setError(message);
      },
    );
  }

  return {
    handleSubmit,
    isPending,
    error,
    setError,
  };
}
