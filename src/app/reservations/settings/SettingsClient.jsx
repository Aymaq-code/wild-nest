"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { useState } from "react";
import { Bell, Moon, Shield, User, Lock } from "lucide-react";
import "@/styles/reservations/settings.css";
import MiniSpinner from "@/components/ui/MiniSpinner";

export default function SettingsClient(user) {
  const { data: session, status } = useSession();

  const [settings, setSettings] = useState({
    emailNotifications: true,
    bookingUpdates: true,
    promotionalEmails: false,
    darkMode: true,
    language: "en",
    twoFactorAuth: false,
  });

  if (status === "loading") {
    return <MiniSpinner />;
  }

  if (!session) {
    redirect("/login");
    return null;
  }

  const handleToggle = (key) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleLanguageChange = (e) => {
    setSettings((prev) => ({
      ...prev,
      language: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Settings saved successfully!");
  };

  return (
    <section className="settings-page container">
      <div className="settings-header">
        <h1>⚙️ Settings</h1>
        <p>Manage your account preferences and notification settings</p>
      </div>

      <form onSubmit={handleSubmit} className="settings-grid">
        {/* Profile Settings */}
        <div className="settings-card">
          <div className="settings-card-header">
            <User size={20} className="settings-icon" />
            <h3>Profile Settings</h3>
          </div>
          <div className="settings-card-body">
            <div className="settings-field">
              <label>Display Name</label>
              <input
                type="text"
                defaultValue={session.user.name}
                className="settings-input"
              />
            </div>
            <div className="settings-field">
              <label>Email Address</label>
              <input
                type="email"
                defaultValue={session.user.email}
                className="settings-input"
                disabled
              />
              <p className="settings-hint">Email cannot be changed</p>
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="settings-card">
          <div className="settings-card-header">
            <Bell size={20} className="settings-icon" />
            <h3>Notifications</h3>
          </div>
          <div className="settings-card-body">
            <div className="settings-toggle">
              <div>
                <label>Email Notifications</label>
                <p>Receive booking confirmations and updates via email</p>
              </div>
              <button
                type="button"
                className={`toggle-switch ${settings.emailNotifications ? "active" : ""}`}
                onClick={() => handleToggle("emailNotifications")}>
                <span className="toggle-slider"></span>
              </button>
            </div>

            <div className="settings-toggle">
              <div>
                <label>Booking Updates</label>
                <p>Get notified about changes to your bookings</p>
              </div>
              <button
                type="button"
                className={`toggle-switch ${settings.bookingUpdates ? "active" : ""}`}
                onClick={() => handleToggle("bookingUpdates")}>
                <span className="toggle-slider"></span>
              </button>
            </div>

            <div className="settings-toggle">
              <div>
                <label>Promotional Emails</label>
                <p>Receive special offers and discounts</p>
              </div>
              <button
                type="button"
                className={`toggle-switch ${settings.promotionalEmails ? "active" : ""}`}
                onClick={() => handleToggle("promotionalEmails")}>
                <span className="toggle-slider"></span>
              </button>
            </div>
          </div>
        </div>

        {/* Appearance Settings */}
        <div className="settings-card">
          <div className="settings-card-header">
            <Moon size={20} className="settings-icon" />
            <h3>Appearance</h3>
          </div>
          <div className="settings-card-body">
            <div className="settings-toggle">
              <div>
                <label>Dark Mode</label>
                <p>Enable dark theme for the website</p>
              </div>
              <button
                type="button"
                className={`toggle-switch ${settings.darkMode ? "active" : ""}`}
                onClick={() => handleToggle("darkMode")}>
                <span className="toggle-slider"></span>
              </button>
            </div>

            <div className="settings-field">
              <label>Language</label>
              <select
                value={settings.language}
                onChange={handleLanguageChange}
                className="settings-select">
                <option value="en">English</option>
                <option value="fa">فارسی</option>
                <option value="ps">پښتو</option>
                <option value="es">Español</option>
                <option value="fr">Français</option>
              </select>
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="settings-card">
          <div className="settings-card-header">
            <Shield size={20} className="settings-icon" />
            <h3>Security</h3>
          </div>
          <div className="settings-card-body">
            <div className="settings-toggle">
              <div>
                <label>Two-Factor Authentication</label>
                <p>Add an extra layer of security to your account</p>
              </div>
              <button
                type="button"
                className={`toggle-switch ${settings.twoFactorAuth ? "active" : ""}`}
                onClick={() => handleToggle("twoFactorAuth")}>
                <span className="toggle-slider"></span>
              </button>
            </div>

            <button type="button" className="btn-change-password">
              <Lock size={18} />
              Change Password
            </button>
          </div>
        </div>

        {/* Save Button */}
        <div className="settings-actions">
          <button type="submit" className="btn-save-settings">
            💾 Save Settings
          </button>
        </div>
      </form>
    </section>
  );
}
