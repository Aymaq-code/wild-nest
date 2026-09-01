"use client";

import { useState } from "react";
import "@/styles/components/cabins/seeMore.css";

export default function SeeMore({ description, maxLength = 200 }) {
  const [showMore, setShowMore] = useState(false);

  if (description.length <= maxLength) {
    return <span className="seeMore-text">{description}</span>;
  }

  const toggleShowMore = () => {
    setShowMore(!showMore);
  };

  const displayedText = showMore
    ? description
    : `${description.slice(0, maxLength)}...`;

  return (
    <span className="seeMore-container">
      <span className="seeMore-text">{displayedText}</span>

      <button
        type="button"
        className="seeMore-button"
        onClick={toggleShowMore}
        aria-expanded={showMore}>
        {showMore ? "Show less" : "Show more"}
      </button>
    </span>
  );
}
