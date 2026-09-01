"use client";

import { deleteReservation } from "@/lib/actions/deleteReservation";
import { useRouter } from "next/navigation";
import { useCallback, useTransition } from "react";
import { toast } from "react-toastify";

export function useDeleteReservation(reservationId) {
  const router = useRouter();

  const [isPending, startTransition] = useTransition();

  const handleDelete = useCallback(() => {
    startTransition(async () => {
      const result = await deleteReservation(reservationId);

      if (!result.success) {
        toast.error(result.message);
        return;
      }

      toast.success(result.message);

      router.refresh();
    });
  }, [reservationId]);

  return {
    handleDelete,
    isPending,
  };
}
