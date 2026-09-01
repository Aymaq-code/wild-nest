import { createReservation } from "@/lib/actions/createReservation";
import { formatDate } from "@/utils/helpers";
import { useRouter } from "next/navigation";
import { useCallback, useTransition } from "react";
import { toast } from "react-toastify";

export function useCreateReserveCabin({
  cabin,
  guests,
  specialRequests,
  totalPrice,
  selectedRange,
}) {
  const route = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleReserveCabin = useCallback(() => {
    startTransition(async () => {
      try {
        const result = await createReservation({
          cabinId: cabin.id,
          startDate: formatDate(selectedRange.from),
          endDate: formatDate(selectedRange.to),
          guests: Number(guests),
          specialRequests,
          totalPrice,
          cabinName: cabin.name,
          cabinImg: cabin.image,
        });
        if (!result.success) {
          toast.error(result.message);
          return;
        }

        toast.success(result.message);

        route.push("/reservations");
      } catch (error) {
        toast.error(error.message);
      }
    });
  }, [cabin, guests, specialRequests, selectedRange, totalPrice, route]);

  return { handleReserveCabin, isPending };
}
