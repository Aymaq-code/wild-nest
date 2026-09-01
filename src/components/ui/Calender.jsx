"use client";

import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import "@/styles/ui/calendar.css";
import "@/styles/ui/signinBtn.css";
import { formatCurrency } from "@/utils/helpers";

export default function Calendar({
  cabin,
  range,
  setRange,
  nights,
  priceAfterDiscount,
  totalCost,
  handleClear,
}) {
  const hasDiscount = cabin.discount > 0;

  return (
    <div className="calendar">
      <div className="calendar-container">
        <DayPicker
          captionLayout="dropdown"
          mode="range"
          selected={range}
          onSelect={setRange}
          numberOfMonths={2}
          disabled={{ before: new Date() }}
          className="rdp-custom"
        />
      </div>

      <footer className="calendar_footer">
        <div className="calendar_footer-price-discount">
          <p className="calendar_footer-price">
            {formatCurrency(priceAfterDiscount)}
          </p>
          {hasDiscount && (
            <p className="calendar_footer-discount">-{cabin.discount}%</p>
          )}
        </div>

        {range?.from && range?.to && (
          <>
            <div className="calendar_footer-nights">
              <p>nights/</p>
              <p>x{nights}</p>
            </div>
            <div className="calendar_footer-totalCost">
              <p>Total:</p>
              <p>{formatCurrency(totalCost)}</p>
            </div>
          </>
        )}

        {range?.from && (
          <button className="calendar_footer-button" onClick={handleClear}>
            Clear
          </button>
        )}
      </footer>
    </div>
  );
}
