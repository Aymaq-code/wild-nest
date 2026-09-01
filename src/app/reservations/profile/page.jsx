import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Home, LogOut, Settings, User } from "lucide-react";
import { signOut } from "@/lib/auth";
import "@/styles/reservations/profile.css";

export const metadata = {
  title: "My Profile",
  description: "Manage your account preferences and notification settings",
};
export default async function ProfilePage() {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  const { user } = session;

  // Demo data
  const stats = {
    totalBookings: 12,
    totalNights: 45,
    favoriteCabin: "Bamyan Valley View Cabin",
    memberSince: "January 2024",
  };

  return (
    <section className="profile-page container">
      <div className="profile-header">
        <h1>My Profile</h1>
        <p>Manage your account information and preferences</p>
      </div>

      <div className="profile-grid">
        {/* ---------- Avatar & Info ---------- */}
        <div className="profile-card profile-avatar-card">
          <div className="profile-avatar-wrapper">
            <div className="profile-avatar">
              <Image
                src={user.image || "/default-avatar.png"}
                alt={user.name || "User"}
                fill
                className="profile-avatar-image"
                priority
              />
            </div>
            <span className="profile-status online">● Online</span>
          </div>

          <div className="profile-user-info">
            <h2>{user.name}</h2>
            <p className="profile-email">{user.email}</p>
            <p className="profile-member-since">
              Member since {stats.memberSince}
            </p>
          </div>

          <div className="profile-actions">
            <Link href="/profile/edit" className="btn-edit-profile">
              <User size={18} />
              Edit Profile
            </Link>
            <form
              action={async () => {
                "use server";
                await signOut({ redirectTo: "/" });
              }}>
              <button type="submit" className="btn-signout-profile">
                <LogOut size={18} />
                Sign Out
              </button>
            </form>
          </div>
        </div>

        {/* ---------- Stats ---------- */}
        <div className="profile-card profile-stats-card">
          <h3>Booking Statistics</h3>
          <div className="profile-stats-grid">
            <div className="stat-item">
              <span className="stat-icon">🏕️</span>
              <div>
                <p className="stat-number">{stats.totalBookings}</p>
                <p className="stat-label">Total Bookings</p>
              </div>
            </div>
            <div className="stat-item">
              <span className="stat-icon">📅</span>
              <div>
                <p className="stat-number">{stats.totalNights}</p>
                <p className="stat-label">Nights Stayed</p>
              </div>
            </div>
            <div className="stat-item">
              <span className="stat-icon">⭐</span>
              <div>
                <p className="stat-number">4.9</p>
                <p className="stat-label">Average Rating</p>
              </div>
            </div>
          </div>
        </div>

        {/* ---------- Quick Actions ---------- */}
        <div className="profile-card profile-actions-card">
          <h3>Quick Actions</h3>
          <div className="profile-quick-actions">
            <Link href="/cabins" className="quick-action">
              <Home size={20} />
              <span>Browse Cabins</span>
            </Link>
            <Link href="/reservations" className="quick-action">
              <CalendarDays size={20} />
              <span>My Reservations</span>
            </Link>
            <Link href="/settings" className="quick-action">
              <Settings size={20} />
              <span>Settings</span>
            </Link>
          </div>
        </div>

        {/* ---------- Recent Activity ---------- */}
        <div className="profile-card profile-activity-card">
          <h3>Recent Activity</h3>
          <div className="profile-activity-list">
            <div className="activity-item">
              <span className="activity-dot"></span>
              <div>
                <p className="activity-text">
                  Booked &quot;Bamyan Valley View Cabin&quot;
                </p>
                <p className="activity-date">2 days ago</p>
              </div>
            </div>
            <div className="activity-item">
              <span className="activity-dot"></span>
              <div>
                <p className="activity-text">
                  Reviewed &quot;Koh-e Baba Mountain Cabin&quot;
                </p>
                <p className="activity-date">1 week ago</p>
              </div>
            </div>
            <div className="activity-item">
              <span className="activity-dot"></span>
              <div>
                <p className="activity-text">Updated profile information</p>
                <p className="activity-date">2 weeks ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
