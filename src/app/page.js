"use client";

import Link from "next/link";
import "@/styles/home/home.css";

export default function Hero() {
  return (
    <section className="home">
      <div className="hero-content">
        <h1 className="hero-title">
          Find Your Perfect <br />
          <span className="highlight">Wild Nest</span>
        </h1>

        <p className="hero-description">
          Escape to nature with our handpicked cabins. Book your dream getaway
          in the heart of the wilderness.
        </p>

        <div className="hero-buttons">
          <Link href="/cabins" className="btn-hero-primary">
            Explore Cabins
          </Link>
        </div>
      </div>
    </section>
  );
}
