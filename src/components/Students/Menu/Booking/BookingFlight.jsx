import React, { useEffect, useState } from "react";
import StudentNavBar from "../../StudentNavBar";
import { StudentSideBar } from "../../StudentSideBar";
import WeatherSet from "../../CurrenrWeather";
import BackTop from "../../../Admin/BackTop";
import { authenticatedFetch } from "../../../../api";
import "../../../Dashboard.css";

const readUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
};

const BookingFlight = () => {
  const user = readUser();
  const [date, setDate] = useState("");
  const [destination, setDestination] = useState("");
  const [duration, setDuration] = useState("");
  const [aircraft, setAircraft] = useState("");
  const [instructor, setInstructor] = useState("");
  const [bookings, setBookings] = useState([]);
  const [instructors, setInstructors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [successful, setSuccessful] = useState(false);

  useEffect(() => {
    if (!user || user.type !== "Student") {
      window.location.replace("/");
      return;
    }

    const loadFormData = async () => {
      setLoading(true);
      try {
        const [instructorResponse, bookingResponse] = await Promise.all([
          authenticatedFetch("/instructors"),
          authenticatedFetch(`/bookings?student_id=${user.id}`),
        ]);
        if (!instructorResponse.ok || !bookingResponse.ok) {
          throw new Error("We couldn't load the booking information. Please refresh and try again.");
        }
        const [instructorData, bookingData] = await Promise.all([
          instructorResponse.json(),
          bookingResponse.json(),
        ]);
        setInstructors(Array.isArray(instructorData) ? instructorData : []);
        setBookings(Array.isArray(bookingData) ? bookingData : []);
      } catch (error) {
        setFormError(error.message || "Unable to load booking information.");
      } finally {
        setLoading(false);
      }
    };

    loadFormData();
  }, [user?.id, user?.type]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError("");
    setSuccessful(false);

    if (!date || !destination.trim() || !duration || !aircraft || !instructor) {
      setFormError("Please complete every field before submitting.");
      return;
    }
    if (date < new Date().toISOString().slice(0, 10)) {
      setFormError("Please choose today or a future date.");
      return;
    }
    if (bookings.length >= 3) {
      setFormError("You have reached the maximum of 3 bookings.");
      return;
    }

    const bookingData = {
      student_id: user.id,
      date,
      aircraft,
      instructor_id: instructor,
      destination: destination.trim(),
      duration,
    };

    setSaving(true);
    try {
      const response = await authenticatedFetch("/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.message || data.error || `Booking failed (${response.status}).`);
      }
      setBookings((previous) => [...previous, data]);
      setSuccessful(true);
      setDate("");
      setDestination("");
      setDuration("");
      setAircraft("");
      setInstructor("");
    } catch (error) {
      setFormError(error.message || "Your booking could not be submitted.");
    } finally {
      setSaving(false);
    }
  };

  if (!user || user.type !== "Student") return null;

  const fullName = [user.first_name, user.last_name].filter(Boolean).join(" ");

  return (
    <div className="min-h-screen bg-slate-50">
      <StudentNavBar />
      <StudentSideBar />
      <main className="cc-dashboard md:ml-64">
        <div className="cc-dashboard__heading">
          <div>
            <p className="cc-dashboard__eyebrow">Student portal / Bookings</p>
            <h1 className="cc-dashboard__title">Book a training flight</h1>
            <p className="cc-dashboard__subtitle">Request a flight with your preferred instructor and aircraft.</p>
          </div>
          <div className="cc-booking-limit">
            <span className="cc-booking-limit__label">Active requests</span>
            <strong>{bookings.length} <span>/ 3</span></strong>
          </div>
        </div>

        {formError && <div className="cc-alert cc-alert--error" role="alert">{formError}</div>}
        {successful && <div className="cc-alert cc-alert--success" role="status">Your booking request was submitted successfully.</div>}

        <div className="cc-booking-layout">
          <section className="cc-panel">
            <div className="cc-panel__heading">
              <div>
                <h2 className="cc-panel__title">Flight request details</h2>
                <p className="cc-panel__description">Your profile details are filled in automatically.</p>
              </div>
            </div>
            {loading ? (
              <div className="cc-empty">Loading booking information…</div>
            ) : (
              <form className="cc-booking-form" onSubmit={handleSubmit}>
                <div className="cc-form-field cc-form-field--wide">
                  <label htmlFor="studentName">Student</label>
                  <input id="studentName" value={fullName || user.username || "Student"} readOnly />
                </div>
                <div className="cc-form-field">
                  <label htmlFor="date">Preferred date</label>
                  <input id="date" type="date" min={new Date().toISOString().slice(0, 10)} value={date} onChange={(event) => setDate(event.target.value)} required />
                </div>
                <div className="cc-form-field">
                  <label htmlFor="instructor">Instructor</label>
                  <select id="instructor" value={instructor} onChange={(event) => setInstructor(event.target.value)} required>
                    <option value="">Select an instructor</option>
                    {instructors.map((item) => <option key={item.id} value={item.id}>{item.first_name} {item.last_name}</option>)}
                  </select>
                </div>
                <div className="cc-form-field">
                  <label htmlFor="destination">Destination</label>
                  <input id="destination" type="text" placeholder="Airport or destination" value={destination} onChange={(event) => setDestination(event.target.value)} maxLength={100} required />
                </div>
                <div className="cc-form-field">
                  <label htmlFor="duration">Flight duration</label>
                  <select id="duration" value={duration} onChange={(event) => setDuration(event.target.value)} required>
                    <option value="">Select duration</option>
                    <option value="1 Hr">1 hour</option>
                    <option value="3 Hrs">3 hours</option>
                    <option value="5 Hrs">5 hours</option>
                  </select>
                </div>
                <div className="cc-form-field cc-form-field--wide">
                  <label htmlFor="aircraft">Aircraft</label>
                  <select id="aircraft" value={aircraft} onChange={(event) => setAircraft(event.target.value)} required>
                    <option value="">Select an aircraft</option>
                    <option value="Cessna 172">Cessna 172</option>
                    <option value="Piper Cherokee">Piper Cherokee</option>
                  </select>
                </div>
                <div className="cc-form-actions cc-form-field--wide">
                  <p>Requests are subject to instructor and schedule confirmation.</p>
                  <button type="submit" disabled={saving || bookings.length >= 3}>
                    {saving ? "Submitting…" : bookings.length >= 3 ? "Booking limit reached" : "Submit booking request"}
                  </button>
                </div>
              </form>
            )}
          </section>

          <aside className="cc-booking-aside">
            <section className="cc-panel">
              <h2 className="cc-panel__title">Before you book</h2>
              <ul className="cc-booking-tips">
                <li>Choose a date that works with your training availability.</li>
                <li>Confirm your destination details before submitting.</li>
                <li>Your request will appear in your bookings once saved.</li>
              </ul>
            </section>
            <section className="cc-panel cc-weather-panel">
              <h2 className="cc-panel__title">Flight weather</h2>
              <p className="cc-panel__description">Check current weather conditions before planning a flight.</p>
              <WeatherSet />
            </section>
          </aside>
        </div>
      </main>
      <BackTop />
    </div>
  );
};

export default BookingFlight;
