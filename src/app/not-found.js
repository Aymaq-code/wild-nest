import Link from "next/link";
import { Home, ArrowLeft, Search, Compass } from "lucide-react";
import "@/styles/app/not-found.css";

export default function NotFound() {
  return (
    <div className="not-found-container">
      {/* Animated background particles */}
      <div className="particles">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="particle" />
        ))}
      </div>

      <div className="not-found-content">
        {/* 404 Number with gradient */}
        <div className="not-found-number">
          <span className="digit">4</span>
          <div className="zero-wrapper">
            <span className="digit zero">0</span>
            <div className="zero-ring"></div>
          </div>
          <span className="digit">4</span>
        </div>

        {/* Decorative line */}
        <div className="divider-line">
          <span className="line"></span>
          <span className="dot">✦</span>
          <span className="line"></span>
        </div>

        {/* Message */}
        <h1 className="not-found-title">Lost in the Wild?</h1>
        <p className="not-found-description">
          Oops! The page you&apos;re looking for has wandered off into the
          wilderness.
          <br />
          Let&lsquo;s get you back on track.
        </p>

        {/* Action buttons */}
        <div className="action-buttons">
          <Link href="/" className="btn-primary">
            <Home size={18} />
            Back to Home
          </Link>
        </div>

        {/* Quick links */}
        <div className="quick-links">
          <span className="quick-label">Popular Pages</span>
          <div className="links-grid">
            <Link href="/destinations" className="quick-link">
              <Compass size={14} />
              Destinations
            </Link>
            <Link href="/stays" className="quick-link">
              Stays
            </Link>
            <Link href="/experiences" className="quick-link">
              Experiences
            </Link>
            <Link href="/about" className="quick-link">
              About Us
            </Link>
          </div>
        </div>

        {/* Fun illustration */}
        <div className="illustration">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <circle cx="100" cy="100" r="80" className="illustration-bg" />
            <circle cx="100" cy="100" r="60" className="illustration-ring" />
            <path d="M70 120 Q100 80 130 120" className="illustration-path" />
            <circle cx="80" cy="90" r="6" className="illustration-dot" />
            <circle cx="120" cy="90" r="6" className="illustration-dot" />
            <path d="M90 110 Q100 120 110 110" className="illustration-smile" />
          </svg>
        </div>
      </div>
    </div>
  );
}
