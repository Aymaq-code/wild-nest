import "@/styles/about/aboutContentAmar.css";

const stats = [
  ["4500", "Customer Satisfaction"],
  ["3890+", "Occupancy Rate"],
  ["420 Hours", "Average Rental Duration"],
  ["100+", "Popular Amenities"],
];

export default function AboutContentAmar() {
  return (
    <div className="stats-grid">
      {stats.map(([value, label]) => (
        <div key={label}>
          <p className="stat-value">{value}</p>
          <p className="stat-label">{label}</p>
        </div>
      ))}
    </div>
  );
}
