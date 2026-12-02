import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { post } from "../utils/api";
import { useReadingList } from "../context/ReadingListContext";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { readingList } = useReadingList();
  const redirectTo = location.state?.from?.pathname || "/";

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await post("/auth/login", form);
      localStorage.setItem("token", data.token);

      // Stretch: push the guest's reading list into the account (best effort).
      if (readingList.length > 0) {
        try {
          await post("/reading-list/merge", { books: readingList }, data.token);
        } catch {
          /* local list is kept either way */
        }
      }
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <h1>Log in</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={form.email} onChange={handleChange} required />

        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" value={form.password} onChange={handleChange} required />

        {error && <p role="alert">{error}</p>}
        <button type="submit" disabled={loading}>{loading ? "Logging in…" : "Log in"}</button>
      </form>
      <p>No account? <Link to="/register">Register</Link></p>
    </main>
  );
}
