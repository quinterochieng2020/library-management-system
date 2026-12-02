import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { post } from "../utils/api";

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await post("/auth/register", form);
      if (data.token) {
        localStorage.setItem("token", data.token);
        navigate("/", { replace: true });
      } else {
        navigate("/login", { replace: true }); // API didn't return a token: log in next
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <h1>Create an account</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" value={form.name} onChange={handleChange} required />

        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={form.email} onChange={handleChange} required />

        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" minLength={6} value={form.password} onChange={handleChange} required />

        {error && <p role="alert">{error}</p>}
        <button type="submit" disabled={loading}>{loading ? "Creating account…" : "Register"}</button>
      </form>
      <p>Already registered? <Link to="/login">Log in</Link></p>
    </main>
  );
}
