import ResrvSidebar from "@/components/reservations.js/ResrvSidebar";
import "@/styles/reservations/reservations.css";

export default function Layout({ children }) {
  return (
    <div className="reservations-layout container">
      <div className="reservations-container">
        <div className="reservations-sidebar-wrapper">
          <ResrvSidebar />
        </div>

        <div className="reservations-content-wrapper">{children}</div>
      </div>
    </div>
  );
}
