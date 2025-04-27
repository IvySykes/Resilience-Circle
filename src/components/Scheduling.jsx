import React, { useEffect, useState } from "react";
import { practitioner } from "../practitionerData";
import { getBookings, setBookings } from "../utils/bookingStorage";

const Scheduling = ({ isSelf }) => {
  const [bookings, setLocalBookings] = useState({});
  const profile = practitioner[0]; // Use routing/dynamic loading for multiple
  const [user, setUser] = useState({ username: "", email: "" });
  useEffect(() => {
    setLocalBookings(getBookings());
    const email = localStorage.getItem("userEmail"); // retrieve stored email

    if (email) {
      fetch(`${import.meta.env.VITE_API_BASE_URL}/Profile/Posts?email=${email}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.username && data.email) {
            setUser({ username: data.username, email: data.email });
          } else {
            console.error("User data incomplete or not found.");
          }
        })
        .catch((err) => console.error("Error fetching user:", err));
    }
  }, []);

  const handleBookSlot = (slot) => {
    const current = getBookings();
    if (current[profile.id]?.[slot]) {
      alert("Slot already booked.");
      return;
    }

    const updated = {
      ...current,
      [profile.id]: {
        ...current[profile.id],
        [slot]: {
          bookedBy: user.id,
          name: user.username,
          email: user.email,
        },
      },
    };

    setBookings(updated);
    setLocalBookings(updated);
    alert("Appointment booked!");
  };

  const getAppointments = () => bookings[profile.id] || {};

  const handleCancel = (slot) => {
    const confirmCancel = window.confirm(
      `Are you sure you want to cancel the appointment for "${slot}"?`
    );
    if (!confirmCancel) return;

    const current = getBookings();
    if (!current[profile.id]?.[slot]) {
      alert("No such appointment exists.");
      return;
    }

    const { [slot]: removed, ...remainingSlots } = current[profile.id];
    const updated = {
      ...current,
      [profile.id]: remainingSlots,
    };

    setBookings(updated);
    setLocalBookings(updated);
    alert("Appointment cancelled.");
  };

  return (
    <div
      style={{
        width: "340px",
        padding: "12px",
        background: "#E6E6EE",
        position: "sticky",
        top: "120px",
        borderRadius: "16px",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        height: "fit-content",
      }}
    >
      {isSelf ? (
        <>
          <div
            style={{
              color: "var(--Black, rgba(0, 0, 0, 0.80))",
              fontFamily: "DM Sans",
              fontSize: "20px",
              fontStyle: "normal",
              fontWeight: "500",
              lineHeight: "30px",
            }}
          >
            Your Upcoming Appointments
          </div>
          <ul>
            {Object.entries(getAppointments()).map(([slot, user]) => (
              <li
                key={slot}
                style={{
                  fontSize: "16px",
                  fontWeight: "400",
                  lineHeight: "24px",
                  fontFamily: "DM Sans",
                  color: "var(--Black, rgba(0, 0, 0, 0.80))",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <p>
                  {slot} — Booked by {user.name} ({user.email})
                </p>
                <button
                  onClick={() => handleCancel(slot)}
                  style={{
                    color: "red",
                    cursor: "pointer",
                    padding: "4px 12px",
                    background: "rgba(255, 184, 168, 0.72)",
                    borderRadius: "6px",
                  }}
                >
                  Cancel
                </button>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <>
          <div
            style={{
              color: "var(--Black, rgba(0, 0, 0, 0.80))",
              fontFamily: "DM Sans",
              fontSize: "20px",
              fontStyle: "normal",
              fontWeight: "500",
              lineHeight: "30px",
            }}
          >
            Book an Appointment
          </div>
          <ul style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {profile.availableSlots.map((slot) => (
              <li
                key={slot}
                style={{
                  fontSize: "16px",
                  fontWeight: "400",
                  lineHeight: "24px",
                  fontFamily: "DM Sans",
                  color: "var(--Black, rgba(0, 0, 0, 0.80))",
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                {slot}
                {bookings[profile.id]?.[slot] ? (
                  <span
                    style={{
                      color: "#06402B",
                      padding: "4px 12px",
                      fontFamily: "DM Sans",
                      fontSize: "16px",
                      lineHeight: "24px",
                      display: "inline-block",
                      borderRadius: "6px",
                      backgroundColor: "#B3EFBD",
                      fontWeight: "500",
                    }}
                  >
                    Booked
                  </span>
                ) : (
                  <button
                    style={{
                      padding: "4px 12px",
                      background: "rgba(117,117,117, 0.24)",
                      cursor: "pointer",
                      borderRadius: "6px",
                    }}
                    onClick={() => handleBookSlot(slot)}
                  >
                    Book
                  </button>
                )}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
};

export default Scheduling;
