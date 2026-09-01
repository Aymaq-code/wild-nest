"use client";

import { useTransition } from "react";
import { updateReservation } from "@/lib/actions/updateReservation";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

export function useEditReservation() {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  function handleUpdate(reservationId, data, onSuccess, onError) {
    if (!reservationId) {
      const errorMsg = "Reservation ID is required";
      toast.error(errorMsg);
      if (onError) onError(errorMsg);
      return;
    }

    startTransition(async () => {
      try {
        const result = await updateReservation(reservationId, data);

        if (!result.success) {
          toast.error(result.message);
          if (onError) onError(result.message);
          return;
        }

        toast.success(result.message);

        if (onSuccess) {
          onSuccess();
        }

        router.refresh();
      } catch (error) {
        const errorMessage = error.message || "Something went wrong";
        toast.error(errorMessage);
        if (onError) onError(errorMessage);
      }
    });
  }

  return {
    isPending,
    handleUpdate,
  };
}
