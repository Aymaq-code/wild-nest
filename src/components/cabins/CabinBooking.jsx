"use client";

import Calender from "../ui/Calender";
import { differenceInDays } from "date-fns";
import { useState } from "react";
import CabinReservation from "./CabinReservation";
import "@/styles/components/cabins/cabinBooking.css";

export default function CabinBooking({ cabin }) {
  const [range, setRange] = useState();

  const handleClear = () => {
    setRange(undefined);
  };

  // Calculate nights
  const nights =
    range?.from && range?.to ? differenceInDays(range.to, range.from) : 0;

  // Calculate total cost (price after discount per night)
  const priceAfterDiscount = cabin.price - cabin.discount;
  const totalCost = nights > 0 ? priceAfterDiscount * nights : 0;

  return (
    <div className="cabinBooking">
      <h1>Reserve today pay on arrival.</h1>

      <div className="cabinBooking-container">
        <Calender
          cabin={cabin}
          range={range}
          setRange={setRange}
          nights={nights}
          priceAfterDiscount={priceAfterDiscount}
          totalCost={totalCost}
          handleClear={handleClear}
        />

        <CabinReservation cabin={cabin} selectedRange={range} />
      </div>
    </div>
  );
}
