"use client";

import "@/styles/about/aboutImages.css";
import Image from "next/image";
import img_1 from "../../../public/about-1.webp";
import img_2 from "../../../public/about2.jpg";

export default function AboutImages() {
  return (
    <aside className="image-grid">
      <div className="image-wrapper-1">
        <Image
          src={img_1}
          alt="Cabin near a mountain lake"
          fill
          className="object-cover object-center"
          sizes="(max-width: 1024px) 70vw, 340px"
          priority
        />
      </div>

      <div className="image-wrapper-2">
        <Image
          src={img_2}
          alt="Luxury cabin interior"
          fill
          className="object-cover object-center"
          sizes="(max-width: 1024px) 60vw, 290px"
        />
      </div>
    </aside>
  );
}
