import "@/styles/about/aboutContent.css";

export default function AboutContent() {
  return (
    <div className="aboutContent">
      <div className="">
        <h1 className="title">Discover Your Perfect Escape</h1>

        <div className="content">
          <p>
            Our luxury cabins provide a peaceful retreat where comfort meets
            nature. Enjoy a relaxing atmosphere, beautiful surroundings, and a
            memorable experience away from everyday life.
          </p>

          <p>
            Designed with modern comfort and rustic charm, each cabin offers
            everything you need for a cozy and unforgettable stay.
          </p>

          <p>
            Whether you are looking for adventure or relaxation, our cabins are
            the perfect place to create lasting memories.
          </p>
        </div>
      </div>

      <div className="about-features">
        <div className="feature-item">
          <span className="feature-number">50+</span>
          <span className="feature-label">Luxury Cabins</span>
        </div>
        <div className="feature-item">
          <span className="feature-number">1000+</span>
          <span className="feature-label">Happy Guests</span>
        </div>
        <div className="feature-item">
          <span className="feature-number">4.9★</span>
          <span className="feature-label">Average Rating</span>
        </div>
      </div>
    </div>
  );
}
