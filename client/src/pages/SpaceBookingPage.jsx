import { useState } from "react";
import { post, getToken } from "../utils/api";

const SPACES = [
  { id: "study-room-1", label: "Study Room 1" },
  { id: "study-room-2", label: "Study Room 2" },
  { id: "quiet-reading-hall", label: "Quiet Reading Hall" },
  { id: "computer-lab", label: "Computer Lab" },
];

const EMPTY = { space: "", date: "", startTime: "", endTime: "" };

export default function SpaceBookingPage() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const today = new Date().toISOString().split("T")[0];
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.endTime <= form.startTime) {
      setStatus({ type: "error", message: "End time must be after start time." });
      return;
    }
    setLoading(true);
    setStatus({ type: "", message: "" });
    try {
      await post("/bookings", form, getToken());
      setStatus({ type: "success", message: "Space booked." });
      setForm(EMPTY);
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <h1>Book a space</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="space">Space</label>
        <select id="space" name="space" value={form.space} onChange={handleChange} required>
          <option value="" disabled>Choose a space</option>
          {SPACES.map((s) => (
            <option key={s.id} value={s.id}>{s.label}</option>
          ))}
        </select>

        <label htmlFor="date">Date</label>
        <input id="date" name="date" type="date" min={today} value={form.date} onChange={handleChange} required />

        <label htmlFor="startTime">Start time</label>
        <input id="startTime" name="startTime" type="time" value={form.startTime} onChange={handleChange} required />

        <label htmlFor="endTime">End time</label>
        <input id="endTime" name="endTime" type="time" value={form.endTime} onChange={handleChange} required />

        {status.message && (
          <p role={status.type === "error" ? "alert" : "status"}>{status.message}</p>
        )}
        <button type="submit" disabled={loading}>{loading ? "Booking…" : "Book space"}</button>
      </form>
    </main>
  );
}
